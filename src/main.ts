// main.ts — CLI of ARA 1549 Election Calendar BR.
//
//   bin/ara1549 demo [--json]
//   bin/ara1549 plan exemplo/eleicao.json [--json]
//   bin/ara1549 grafico [file.svg]
//   bin/ara1549 serve [--porta 15490]
//   bin/ara1549 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { planejar, ErroEleicao, DISCLAIMER } from "./eleicao.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1549 · Election Calendar BR ${VERSAO}
Election calendar, voter deadlines and documents planner — local and private.

Give it an election date and your voter situation; it derives voter
milestones at configurable day offsets (registration/transfer closing,
campaign start, polling-place check, election day, possible second
round, justification window), a document checklist for your situation
and days-remaining counts.

${DISCLAIMER}

Usage:
  ./bin/ara1549 demo                        offline demo (fictional voter)
  ./bin/ara1549 demo --json                 the same demo as JSON
  ./bin/ara1549 plan exemplo/eleicao.json   plan from a JSON file
  ./bin/ara1549 plan file.json --json       full plan as JSON
  ./bin/ara1549 grafico                     print assets/grafico.svg
  ./bin/ara1549 grafico out.svg             write the chart to out.svg
  ./bin/ara1549 serve                       calendar wheel at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1549 --version                   version
  ./bin/ara1549 help                        this help

Input JSON: {"electionDate":"2026-10-04","referenceDate":"2026-04-15",
  "situation":"transfer","documentsHave":["photo-id"],
  "offsets":{"registration-close":-151},
  "customMilestones":[{"id":"family-trip","label":"Family trip","offsetDays":-14}]}
Situations: first-time, regular, transfer, regularization,
young-optional, senior-optional, abroad.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    const lang = opcao(rest, "--lang");
    if (lang !== undefined && !["en", "pt", "es"].includes(lang))
      throw new ErroEleicao("--lang must be en, pt or es");
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1549 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new ErroEleicao("usage: ara1549 plan <eleicao.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroEleicao(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = planejar(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2)
        : relatorioDemo(plano, `plan from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroEleicao("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
