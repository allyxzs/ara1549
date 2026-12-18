// demo.ts — deterministic offline demo: a fictional voter transferring
// their registration ahead of a fictional 2026-10-04 election, seen
// from the fixed reference date 2026-04-15.
import { planejar } from "./eleicao.ts";
import type { Plano } from "./eleicao.ts";

export const DATA_REFERENCIA = "2026-04-15";

export const ENTRADA_DEMO = {
  electionDate: "2026-10-04",
  referenceDate: DATA_REFERENCIA,
  situation: "transfer",
  documentsHave: ["photo-id", "previous-title"],
};

export const ROTULOS_EN: Record<string, string> = {
  "registration-close": "Registration / transfer closing (estimate)",
  "status-check": "Check registration status",
  "campaign-start": "Campaign period starts (estimate)",
  "polling-place-check": "Confirm polling place",
  "travel-plan": "Travel / absence plan",
  "election-day": "Election day (1st round)",
  "second-round": "Possible second round",
  "justification-deadline": "Absence justification window ends (estimate)",
  "regularization-check": "Regularize pending issues",
};

export const DOCS_EN: Record<string, string> = {
  "photo-id": "Official photo ID",
  "proof-of-residence": "Proof of residence",
  "voter-title": "Voter title (título de eleitor)",
  "birth-certificate": "Birth certificate",
  "proof-of-new-residence": "Proof of new residence",
  "fine-receipt": "Fine payment receipt",
  "previous-title": "Previous voter title",
  "passport-or-consular": "Passport / consular registration",
  "polling-place-note": "Polling place note (zone/section)",
  "justification-form": "Absence justification form",
};

export function executarDemo(): Plano {
  return planejar(ENTRADA_DEMO);
}

export function relatorioDemo(p: Plano = executarDemo(), titulo = "demo (fictional voter)"): string {
  const s = p.summary;
  const lines = [
    `ARA 1549 Election Calendar BR — ${titulo}`,
    `Election: ${p.electionDate} · Reference: ${p.referenceDate} · Situation: ${p.situation}` +
      (p.votingOptional ? " (voting optional)" : ""),
    `Days until election: ${s.daysUntilElection} · Next milestone: ${s.nextMilestoneId ?? "—"}` +
      (s.daysToNextMilestone !== null ? ` in ${s.daysToNextMilestone} day(s)` : ""),
    `Document readiness: ${s.readinessPct}% (${s.requiredHave}/${s.requiredTotal} required)` +
      (s.missingRequired.length ? ` · missing: ${s.missingRequired.join(", ")}` : ""),
    "",
    "Milestones (configurable estimates):",
    ...p.milestones.map((m) =>
      `  ${m.date}  ${(ROTULOS_EN[m.id] ?? m.label).padEnd(48)} ` +
      `${m.status.padEnd(8)} ${m.daysFromReference >= 0 ? "in " : ""}${m.daysFromReference}d`),
    "",
    "Document checklist:",
    ...p.checklist.map((c) =>
      `  [${c.have ? "x" : " "}] ${(DOCS_EN[c.id] ?? c.id).padEnd(38)} ${c.required ? "required" : "optional"}`),
    "",
    `Recommendations: ${s.recommendations.join(", ")}`,
    `Note: ${p.disclaimer}`,
  ];
  return lines.join("\n") + "\n";
}
