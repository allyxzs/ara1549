// eleicao.ts — core of ARA 1549 Election Calendar BR.
//
// From an election date YOU inform, it derives voter milestones at
// configurable day offsets (registration/transfer closing, campaign
// start, polling-place check, election day, possible second round,
// justification window...), a document checklist per voter situation
// and days-remaining math against a reference date.
//
// HONEST LIMIT: the offsets are configurable ESTIMATES for planning.
// They do not replace the TSE, your TRE or the electoral registry
// office (cartório eleitoral) — always confirm official dates.

export class ErroEleicao extends Error {}

export type Situacao =
  | "first-time" | "regular" | "transfer" | "regularization"
  | "young-optional" | "senior-optional" | "abroad";

export const SITUACOES: Situacao[] = [
  "first-time", "regular", "transfer", "regularization",
  "young-optional", "senior-optional", "abroad",
];

// Document catalog (ids; the page translates doc_<id>).
export const DOCUMENTOS = [
  "photo-id", "proof-of-residence", "voter-title", "birth-certificate",
  "proof-of-new-residence", "fine-receipt", "previous-title",
  "passport-or-consular", "polling-place-note", "justification-form",
] as const;
export type DocumentoId = (typeof DOCUMENTOS)[number];

// Which documents each voter situation should gather. required=true
// means the plan counts it toward readiness; the rest are "bring if
// you have it" helpers. This is a planning checklist, not an official
// requirement list — confirm at the cartório eleitoral.
const CHECKLIST: Record<Situacao, { id: DocumentoId; required: boolean }[]> = {
  "first-time": [
    { id: "photo-id", required: true },
    { id: "proof-of-residence", required: true },
    { id: "birth-certificate", required: false },
    { id: "polling-place-note", required: false },
  ],
  regular: [
    { id: "photo-id", required: true },
    { id: "voter-title", required: false },
    { id: "polling-place-note", required: false },
  ],
  transfer: [
    { id: "photo-id", required: true },
    { id: "proof-of-new-residence", required: true },
    { id: "previous-title", required: false },
    { id: "polling-place-note", required: false },
  ],
  regularization: [
    { id: "photo-id", required: true },
    { id: "proof-of-residence", required: true },
    { id: "fine-receipt", required: false },
    { id: "voter-title", required: false },
  ],
  "young-optional": [
    { id: "photo-id", required: true },
    { id: "proof-of-residence", required: true },
    { id: "birth-certificate", required: false },
  ],
  "senior-optional": [
    { id: "photo-id", required: true },
    { id: "voter-title", required: false },
    { id: "polling-place-note", required: false },
  ],
  abroad: [
    { id: "passport-or-consular", required: true },
    { id: "photo-id", required: true },
    { id: "proof-of-residence", required: false },
    { id: "justification-form", required: false },
  ],
};

export interface MarcoPadrao { id: string; offsetDays: number; category: string }

// Default offsets (days relative to election day) — ESTIMATES you can
// override per milestone via `offsets` in the input.
export const MARCOS_PADRAO: MarcoPadrao[] = [
  { id: "registration-close", offsetDays: -150, category: "registration" },
  { id: "status-check", offsetDays: -120, category: "registration" },
  { id: "campaign-start", offsetDays: -50, category: "campaign" },
  { id: "polling-place-check", offsetDays: -30, category: "voting" },
  { id: "travel-plan", offsetDays: -7, category: "voting" },
  { id: "election-day", offsetDays: 0, category: "voting" },
  { id: "second-round", offsetDays: 21, category: "voting" },
  { id: "justification-deadline", offsetDays: 60, category: "after" },
  { id: "regularization-check", offsetDays: 90, category: "after" },
];

export interface EntradaPlano {
  electionDate: string;
  referenceDate?: string;
  situation?: Situacao;
  documentsHave?: string[];
  offsets?: Record<string, number>;
  customMilestones?: { id: string; label: string; offsetDays: number }[];
}

export interface Marco {
  id: string; label: string; category: string;
  offsetDays: number; date: string;
  daysFromReference: number;
  status: "past" | "today" | "upcoming";
}

export interface ItemChecklist {
  id: DocumentoId; required: boolean; have: boolean;
}

export interface Plano {
  electionDate: string;
  referenceDate: string;
  situation: Situacao;
  votingOptional: boolean;
  milestones: Marco[];
  checklist: ItemChecklist[];
  summary: {
    daysUntilElection: number;
    nextMilestoneId: string | null;
    daysToNextMilestone: number | null;
    pastCount: number;
    upcomingCount: number;
    requiredTotal: number;
    requiredHave: number;
    missingRequired: DocumentoId[];
    readinessPct: number;
    registrationOpen: boolean;
    urgent: boolean;
    recommendations: string[];
  };
  disclaimer: string;
}

export const DISCLAIMER =
  "Deadlines are configurable estimates for planning only. They do not " +
  "replace the TSE, your TRE or the electoral registry office " +
  "(cartório eleitoral) — always confirm the official dates.";

const DAY = 86_400_000;

export function parseData(valor: unknown, campo: string): number {
  if (typeof valor !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(valor))
    throw new ErroEleicao(`${campo} must be a date string YYYY-MM-DD`);
  const [y, m, d] = valor.split("-").map(Number);
  const t = Date.UTC(y, m - 1, d);
  const dt = new Date(t);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d)
    throw new ErroEleicao(`${campo} is not a real calendar date: ${valor}`);
  return t;
}

export function formatarData(t: number): string {
  return new Date(t).toISOString().slice(0, 10);
}

function offsetValido(v: unknown, campo: string): number {
  if (typeof v !== "number" || !Number.isInteger(v) || v < -730 || v > 730)
    throw new ErroEleicao(`${campo} must be an integer between -730 and 730`);
  return v;
}

export function planejar(entrada: unknown): Plano {
  if (typeof entrada !== "object" || entrada === null || Array.isArray(entrada))
    throw new ErroEleicao("input must be a JSON object");
  const e = entrada as Record<string, unknown>;

  const election = parseData(e.electionDate, "electionDate");
  const reference = e.referenceDate === undefined
    ? parseData(formatarData(Date.now()), "referenceDate")
    : parseData(e.referenceDate, "referenceDate");

  const situation = (e.situation ?? "regular") as Situacao;
  if (!SITUACOES.includes(situation))
    throw new ErroEleicao(`situation must be one of: ${SITUACOES.join(", ")}`);

  const have = new Set<string>();
  if (e.documentsHave !== undefined) {
    if (!Array.isArray(e.documentsHave))
      throw new ErroEleicao("documentsHave must be an array of document ids");
    for (const d of e.documentsHave) {
      if (typeof d !== "string" || !(DOCUMENTOS as readonly string[]).includes(d))
        throw new ErroEleicao(`unknown document id: ${String(d)} (known: ${DOCUMENTOS.join(", ")})`);
      have.add(d);
    }
  }

  const offsets: Record<string, number> = {};
  if (e.offsets !== undefined) {
    if (typeof e.offsets !== "object" || e.offsets === null || Array.isArray(e.offsets))
      throw new ErroEleicao("offsets must be an object {milestoneId: days}");
    const known = new Set(MARCOS_PADRAO.map((m) => m.id));
    for (const [k, v] of Object.entries(e.offsets as Record<string, unknown>)) {
      if (!known.has(k)) throw new ErroEleicao(`unknown milestone in offsets: ${k}`);
      offsets[k] = offsetValido(v, `offsets.${k}`);
    }
  }

  const defs: { id: string; label: string; category: string; offsetDays: number }[] =
    MARCOS_PADRAO.map((m) => ({
      id: m.id, label: m.id, category: m.category,
      offsetDays: offsets[m.id] ?? m.offsetDays,
    }));

  if (e.customMilestones !== undefined) {
    if (!Array.isArray(e.customMilestones) || e.customMilestones.length > 20)
      throw new ErroEleicao("customMilestones must be an array of at most 20 items");
    for (const c of e.customMilestones as Record<string, unknown>[]) {
      if (typeof c !== "object" || c === null ||
          typeof c.id !== "string" || !/^[a-z0-9-]{1,40}$/.test(c.id) ||
          typeof c.label !== "string" || c.label.trim() === "" || c.label.length > 80)
        throw new ErroEleicao("each customMilestone needs id (a-z0-9-), label and offsetDays");
      if (defs.some((d) => d.id === c.id))
        throw new ErroEleicao(`duplicate milestone id: ${c.id}`);
      defs.push({ id: c.id, label: c.label, category: "custom",
        offsetDays: offsetValido(c.offsetDays, `customMilestones.${c.id}.offsetDays`) });
    }
  }

  const milestones: Marco[] = defs
    .map((d) => {
      const t = election + d.offsetDays * DAY;
      const days = Math.round((t - reference) / DAY);
      return {
        id: d.id, label: d.label, category: d.category,
        offsetDays: d.offsetDays, date: formatarData(t),
        daysFromReference: days,
        status: (days < 0 ? "past" : days === 0 ? "today" : "upcoming") as Marco["status"],
      };
    })
    .sort((a, b) => a.offsetDays - b.offsetDays || a.id.localeCompare(b.id));

  const checklist: ItemChecklist[] = CHECKLIST[situation].map((c) => ({
    id: c.id, required: c.required, have: have.has(c.id),
  }));
  const required = checklist.filter((c) => c.required);
  const missingRequired = required.filter((c) => !c.have).map((c) => c.id);
  const readinessPct = required.length === 0 ? 100
    : Math.round(((required.length - missingRequired.length) / required.length) * 100);

  const next = milestones.find((m) => m.daysFromReference >= 0) ?? null;
  const registration = milestones.find((m) => m.id === "registration-close")!;
  const daysUntilElection = Math.round((election - reference) / DAY);
  const registrationOpen = registration.daysFromReference >= 0;
  const urgent = (next !== null && next.daysFromReference <= 7) ||
    (missingRequired.length > 0 && registrationOpen && registration.daysFromReference <= 30);

  const recommendations: string[] = [];
  if (missingRequired.length > 0 && registrationOpen) recommendations.push("gather-documents");
  if (missingRequired.length > 0 && !registrationOpen && daysUntilElection >= 0)
    recommendations.push("check-cartorio");
  if (registrationOpen && situation !== "regular") recommendations.push("act-before-registration-close");
  if (daysUntilElection >= 0 && daysUntilElection <= 30) recommendations.push("confirm-polling-place");
  if (daysUntilElection < 0) recommendations.push("justify-or-regularize");
  if (recommendations.length === 0) recommendations.push("keep-calendar");

  return {
    electionDate: formatarData(election),
    referenceDate: formatarData(reference),
    situation,
    votingOptional: situation === "young-optional" || situation === "senior-optional",
    milestones,
    checklist,
    summary: {
      daysUntilElection,
      nextMilestoneId: next?.id ?? null,
      daysToNextMilestone: next?.daysFromReference ?? null,
      pastCount: milestones.filter((m) => m.status === "past").length,
      upcomingCount: milestones.filter((m) => m.status !== "past").length,
      requiredTotal: required.length,
      requiredHave: required.length - missingRequired.length,
      missingRequired,
      readinessPct,
      registrationOpen,
      urgent,
      recommendations,
    },
    disclaimer: DISCLAIMER,
  };
}
