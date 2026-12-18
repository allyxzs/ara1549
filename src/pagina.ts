// pagina.ts — trilingual ballot-calendar-wheel page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Election Calendar BR",
    subtitle: "Election calendar, voter deadlines and a documents planner: milestones counted from the election date you inform.",
    pill: "Ballot calendar wheel · local only",
    daysUntil: "Days until election",
    electionDay: "Election day",
    nextMilestone: "Next milestone",
    readiness: "Document readiness",
    wheelTitle: "The ballot wheel",
    timeline: "Milestone timeline",
    checklist: "Document checklist",
    required: "required", optional: "optional",
    have: "have it", missing: "missing",
    st_past: "past", st_today: "today", st_upcoming: "upcoming",
    inDays: "in {n} day(s)", daysAgo: "{n} day(s) ago", todayWord: "today",
    urgent: "Urgent: a deadline is close or required documents are missing.",
    regOpen: "Registration window (estimate): still open",
    regClosed: "Registration window (estimate): closed",
    optionalVoting: "Voting is optional for this situation",
    formTitle: "Plan your own calendar",
    formHint: "Inform the election date and your situation; nothing leaves this machine. Offsets are configurable estimates.",
    fElection: "Election date", fReference: "Reference date (today)",
    fSituation: "Voter situation", fDocuments: "Documents you already have",
    fRegOffset: "Registration closing offset (days, estimate)",
    planBtn: "Build my calendar", loadDemo: "Reload demo voter",
    error: "Could not build the plan. Check the values and try again.",
    loading: "Loading demo calendar…",
    sit_first_time: "First-time voter", sit_regular: "Regular voter",
    sit_transfer: "Transferring registration", sit_regularization: "Regularizing pending issues",
    sit_young_optional: "Age 16–17 (optional)", sit_senior_optional: "Over 70 (optional)",
    sit_abroad: "Voting abroad",
    m_registration_close: "Registration / transfer closing (estimate)",
    m_status_check: "Check registration status",
    m_campaign_start: "Campaign period starts (estimate)",
    m_polling_place_check: "Confirm polling place",
    m_travel_plan: "Travel / absence plan",
    m_election_day: "Election day (1st round)",
    m_second_round: "Possible second round",
    m_justification_deadline: "Absence justification window ends (estimate)",
    m_regularization_check: "Regularize pending issues",
    doc_photo_id: "Official photo ID",
    doc_proof_of_residence: "Proof of residence",
    doc_voter_title: "Voter title (título de eleitor)",
    doc_birth_certificate: "Birth certificate",
    doc_proof_of_new_residence: "Proof of new residence",
    doc_fine_receipt: "Fine payment receipt",
    doc_previous_title: "Previous voter title",
    doc_passport_or_consular: "Passport / consular registration",
    doc_polling_place_note: "Polling place note (zone/section)",
    doc_justification_form: "Absence justification form",
    rec_gather_documents: "Gather the missing required documents now.",
    rec_check_cartorio: "Registration estimate passed: check your case at the cartório eleitoral.",
    rec_act_before_registration_close: "Act before the registration/transfer closing estimate.",
    rec_confirm_polling_place: "Confirm your polling place and section.",
    rec_justify_or_regularize: "Election passed: justify the absence or regularize pending issues.",
    rec_keep_calendar: "Keep following the calendar; confirm official dates.",
    recommendations: "Recommended next steps",
    limits: "Honest limits: deadlines here are configurable estimates for planning only. They do not replace the TSE, your TRE or the electoral registry office (cartório eleitoral) — always confirm the official dates. The demo voter is fictional.",
    footer: "ARA 1549 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Calendário Eleitoral BR",
    subtitle: "Calendário eleitoral, prazos do eleitor e planejador de documentos: marcos contados a partir da data de eleição que você informar.",
    pill: "Roda-calendário da urna · só local",
    daysUntil: "Dias até a eleição",
    electionDay: "Dia da eleição",
    nextMilestone: "Próximo marco",
    readiness: "Documentos prontos",
    wheelTitle: "A roda da urna",
    timeline: "Linha do tempo dos marcos",
    checklist: "Checklist de documentos",
    required: "obrigatório", optional: "opcional",
    have: "já tenho", missing: "faltando",
    st_past: "passou", st_today: "hoje", st_upcoming: "a caminho",
    inDays: "em {n} dia(s)", daysAgo: "há {n} dia(s)", todayWord: "hoje",
    urgent: "Urgente: um prazo está perto ou faltam documentos obrigatórios.",
    regOpen: "Janela de alistamento (estimativa): ainda aberta",
    regClosed: "Janela de alistamento (estimativa): fechada",
    optionalVoting: "O voto é facultativo nesta situação",
    formTitle: "Planeje seu próprio calendário",
    formHint: "Informe a data da eleição e sua situação; nada sai desta máquina. Os deslocamentos são estimativas configuráveis.",
    fElection: "Data da eleição", fReference: "Data de referência (hoje)",
    fSituation: "Situação do eleitor", fDocuments: "Documentos que você já tem",
    fRegOffset: "Deslocamento do fechamento do alistamento (dias, estimativa)",
    planBtn: "Montar meu calendário", loadDemo: "Recarregar eleitor da demo",
    error: "Não foi possível montar o plano. Confira os valores e tente de novo.",
    loading: "Carregando calendário da demo…",
    sit_first_time: "Primeiro título", sit_regular: "Eleitor regular",
    sit_transfer: "Transferência de domicílio", sit_regularization: "Regularização de pendências",
    sit_young_optional: "16–17 anos (facultativo)", sit_senior_optional: "Mais de 70 (facultativo)",
    sit_abroad: "Voto no exterior",
    m_registration_close: "Fechamento do alistamento / transferência (estimativa)",
    m_status_check: "Conferir situação do título",
    m_campaign_start: "Início da campanha (estimativa)",
    m_polling_place_check: "Confirmar local de votação",
    m_travel_plan: "Plano de viagem / ausência",
    m_election_day: "Dia da eleição (1º turno)",
    m_second_round: "Possível 2º turno",
    m_justification_deadline: "Fim do prazo de justificativa (estimativa)",
    m_regularization_check: "Regularizar pendências",
    doc_photo_id: "Documento oficial com foto",
    doc_proof_of_residence: "Comprovante de residência",
    doc_voter_title: "Título de eleitor",
    doc_birth_certificate: "Certidão de nascimento",
    doc_proof_of_new_residence: "Comprovante da nova residência",
    doc_fine_receipt: "Comprovante de pagamento de multa",
    doc_previous_title: "Título anterior",
    doc_passport_or_consular: "Passaporte / registro consular",
    doc_polling_place_note: "Anotação do local (zona/seção)",
    doc_justification_form: "Formulário de justificativa",
    rec_gather_documents: "Reúna agora os documentos obrigatórios que faltam.",
    rec_check_cartorio: "A estimativa de fechamento passou: confira seu caso no cartório eleitoral.",
    rec_act_before_registration_close: "Aja antes da estimativa de fechamento do alistamento/transferência.",
    rec_confirm_polling_place: "Confirme seu local e seção de votação.",
    rec_justify_or_regularize: "A eleição passou: justifique a ausência ou regularize as pendências.",
    rec_keep_calendar: "Continue acompanhando o calendário; confirme as datas oficiais.",
    recommendations: "Próximos passos recomendados",
    limits: "Limites honestos: os prazos aqui são estimativas configuráveis só para planejamento. Não substituem o TSE, o seu TRE nem o cartório eleitoral — confirme sempre as datas oficiais. O eleitor da demo é fictício.",
    footer: "ARA 1549 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Calendario Electoral BR",
    subtitle: "Calendario electoral, plazos del votante y planificador de documentos: hitos contados desde la fecha de elección que informes.",
    pill: "Rueda-calendario de la urna · solo local",
    daysUntil: "Días hasta la elección",
    electionDay: "Día de la elección",
    nextMilestone: "Próximo hito",
    readiness: "Documentos listos",
    wheelTitle: "La rueda de la urna",
    timeline: "Línea de tiempo de hitos",
    checklist: "Lista de documentos",
    required: "obligatorio", optional: "opcional",
    have: "ya lo tengo", missing: "falta",
    st_past: "pasó", st_today: "hoy", st_upcoming: "en camino",
    inDays: "en {n} día(s)", daysAgo: "hace {n} día(s)", todayWord: "hoy",
    urgent: "Urgente: un plazo está cerca o faltan documentos obligatorios.",
    regOpen: "Ventana de registro (estimación): aún abierta",
    regClosed: "Ventana de registro (estimación): cerrada",
    optionalVoting: "El voto es opcional en esta situación",
    formTitle: "Planifica tu propio calendario",
    formHint: "Informa la fecha de la elección y tu situación; nada sale de esta máquina. Los desplazamientos son estimaciones configurables.",
    fElection: "Fecha de la elección", fReference: "Fecha de referencia (hoy)",
    fSituation: "Situación del votante", fDocuments: "Documentos que ya tienes",
    fRegOffset: "Desplazamiento del cierre de registro (días, estimación)",
    planBtn: "Armar mi calendario", loadDemo: "Recargar votante de la demo",
    error: "No se pudo armar el plan. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando calendario de la demo…",
    sit_first_time: "Primer título", sit_regular: "Votante regular",
    sit_transfer: "Transferencia de domicilio", sit_regularization: "Regularización de pendientes",
    sit_young_optional: "16–17 años (opcional)", sit_senior_optional: "Más de 70 (opcional)",
    sit_abroad: "Voto en el exterior",
    m_registration_close: "Cierre de registro / transferencia (estimación)",
    m_status_check: "Revisar situación del título",
    m_campaign_start: "Inicio de la campaña (estimación)",
    m_polling_place_check: "Confirmar lugar de votación",
    m_travel_plan: "Plan de viaje / ausencia",
    m_election_day: "Día de la elección (1ª vuelta)",
    m_second_round: "Posible 2ª vuelta",
    m_justification_deadline: "Fin del plazo de justificación (estimación)",
    m_regularization_check: "Regularizar pendientes",
    doc_photo_id: "Documento oficial con foto",
    doc_proof_of_residence: "Comprobante de residencia",
    doc_voter_title: "Título de elector",
    doc_birth_certificate: "Certificado de nacimiento",
    doc_proof_of_new_residence: "Comprobante de la nueva residencia",
    doc_fine_receipt: "Comprobante de pago de multa",
    doc_previous_title: "Título anterior",
    doc_passport_or_consular: "Pasaporte / registro consular",
    doc_polling_place_note: "Nota del lugar (zona/sección)",
    doc_justification_form: "Formulario de justificación",
    rec_gather_documents: "Reúne ahora los documentos obligatorios que faltan.",
    rec_check_cartorio: "La estimación de cierre pasó: revisa tu caso en el cartório eleitoral.",
    rec_act_before_registration_close: "Actúa antes de la estimación de cierre de registro/transferencia.",
    rec_confirm_polling_place: "Confirma tu lugar y sección de votación.",
    rec_justify_or_regularize: "La elección pasó: justifica la ausencia o regulariza los pendientes.",
    rec_keep_calendar: "Sigue el calendario; confirma las fechas oficiales.",
    recommendations: "Próximos pasos recomendados",
    limits: "Límites honestos: los plazos aquí son estimaciones configurables solo para planificación. No reemplazan al TSE, a tu TRE ni al cartório eleitoral: confirma siempre las fechas oficiales. El votante de la demo es ficticio.",
    footer: "ARA 1549 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1549 · Election Calendar BR</title>
<style>
:root{--bg:#071009;--panel:rgba(16,34,20,.74);--panel2:rgba(22,46,28,.62);--line:#26502f;--green:#4ade80;--green2:#16a34a;--text:#e9f9ee;--muted:#9dbfa6;--yellow:#facc15;--red:#f87171}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 520px at 88% -12%,#14532d 0,transparent 58%),radial-gradient(720px 440px at -12% 34%,#0d2b16 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1160px;margin:0 auto;padding:22px 18px 42px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;flex:1;min-width:min(100%,320px)}
.wheelmark{flex:0 0 72px;width:72px;height:72px;border-radius:50%;border:3px solid var(--green);position:relative;background:conic-gradient(from -90deg,#4ade80 0 40deg,transparent 40deg 80deg,#22c55e 80deg 120deg,transparent 120deg 160deg,#86efac 160deg 200deg,transparent 200deg 240deg,#16a34a 240deg 280deg,transparent 280deg 320deg,#bbf7d0 320deg 360deg);box-shadow:0 0 26px rgba(74,222,128,.45)}
.wheelmark:after{content:"";position:absolute;inset:17px;border-radius:50%;background:#0a1a0f;border:2px solid var(--line)}
h1{margin:0;font-size:clamp(27px,5vw,43px);letter-spacing:-.02em}h1 .n{color:var(--green)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--green);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--green);color:#0a2412}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:36px;font-weight:850;color:var(--green);line-height:1.05;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
.alertbar{display:none;background:rgba(80,26,26,.55);border:1px solid #7f2d2d;color:#fecaca;border-radius:16px;padding:12px 16px;margin:0 0 16px;font-weight:650}
.alertbar.show{display:block}
.hero{display:grid;grid-template-columns:minmax(min(100%,300px),420px) 1fr;gap:16px;align-items:stretch}
@media(max-width:820px){.hero{grid-template-columns:1fr}}
.panel{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:22px;padding:18px}
h2{font-size:20px;margin:4px 0 12px}
.wheelbox{display:flex;flex-direction:column;align-items:center;gap:8px}
.wheelbox svg{max-width:100%;height:auto}
.regnote{color:var(--muted);font-size:13.5px;text-align:center}
.tl{display:flex;flex-direction:column;gap:9px}
.row{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;background:rgba(10,24,13,.55);border:1px solid var(--line);border-left:5px solid var(--green2);border-radius:14px;padding:10px 14px}
.row.past{opacity:.55;border-left-color:#3f5c46}.row.today{border-left-color:var(--yellow)}
.row .date{font-weight:800;color:var(--green);font-variant-numeric:tabular-nums}
.row .lab{flex:1;min-width:min(100%,220px)}
.badge{padding:2px 10px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid var(--line);color:var(--muted)}
.badge.upcoming{color:var(--green)}.badge.today{color:var(--yellow)}
.row .when{color:var(--muted);font-size:13px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px;margin-top:16px}
.check{display:flex;flex-direction:column;gap:9px}
.doc{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;border:1px solid var(--line);border-radius:14px;padding:10px 14px;background:rgba(10,24,13,.55)}
.doc .box{width:22px;height:22px;border-radius:7px;border:2px solid var(--green2);display:grid;place-items:center;color:#0a2412;font-weight:900;flex:0 0 22px}
.doc.have .box{background:var(--green)}
.doc .lab{flex:1;min-width:min(100%,180px)}
.doc.miss-req{border-color:#7f2d2d}
.meter{height:10px;border-radius:99px;background:#0d2011;overflow:hidden;margin:10px 0 4px}
.meter i{display:block;height:100%;background:linear-gradient(90deg,var(--green2),var(--green));border-radius:99px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input,select{background:#0a1a0f;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.docs{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px}
.docs label{flex-direction:row;align-items:center;gap:7px;border:1px solid var(--line);border-radius:999px;padding:7px 13px;cursor:pointer;color:var(--text)}
.docs input{width:auto;accent-color:var(--green)}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
button.act{background:var(--green);color:#0a2412;border:0;border-radius:999px;padding:11px 22px;font-weight:800;font-size:15px;cursor:pointer}
button.ghost{background:transparent;color:var(--green);border:1px solid var(--line);border-radius:999px;padding:11px 20px;font-weight:700;cursor:pointer}
.err{color:var(--red);min-height:1.2em;margin-top:8px}
.limits{color:var(--muted);line-height:1.55;margin-top:22px}
footer{color:var(--muted);font-size:13px;margin-top:14px}
ul.recs{margin:6px 0 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="wheelmark" aria-hidden="true"></div>
    <div><h1>ARA <span class="n">1549</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="pill"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<div class="stats">
  <div class="stat"><div class="v" id="st-days">—</div><div class="k" data-i18n="daysUntil"></div></div>
  <div class="stat"><div class="v" id="st-election">—</div><div class="k" data-i18n="electionDay"></div></div>
  <div class="stat"><div class="v" id="st-next" style="font-size:22px;padding-top:8px">—</div><div class="k" data-i18n="nextMilestone"></div></div>
  <div class="stat"><div class="v" id="st-ready">—</div><div class="k" data-i18n="readiness"></div></div>
</div>
<div class="alertbar" id="urgent"></div>

<div class="hero">
  <section class="panel wheelbox"><h2 data-i18n="wheelTitle" style="align-self:flex-start"></h2>
    <div id="wheel"></div><div class="regnote" id="regnote"></div></section>
  <section class="panel"><h2 data-i18n="timeline"></h2><div class="tl" id="timeline"></div></section>
</div>

<div class="cols">
  <section class="panel"><h2 data-i18n="checklist"></h2>
    <div class="meter"><i id="ready-meter" style="width:0%"></i></div>
    <div class="check" id="checklist"></div></section>
  <section class="panel"><h2 data-i18n="recommendations"></h2><ul class="recs" id="recs"></ul></section>
</div>

<section class="panel" style="margin-top:16px">
  <h2 data-i18n="formTitle"></h2><p class="sub" data-i18n="formHint"></p>
  <form id="plan-form">
    <label><span data-i18n="fElection"></span><input type="date" id="f-election" value="2026-10-04" required></label>
    <label><span data-i18n="fReference"></span><input type="date" id="f-reference" value="2026-04-15" required></label>
    <label><span data-i18n="fSituation"></span><select id="f-situation"></select></label>
    <label><span data-i18n="fRegOffset"></span><input type="number" id="f-regoffset" value="-150" min="-730" max="730" step="1"></label>
    <div class="docs" id="f-docs" aria-label="documents"></div>
  </form>
  <div class="btns">
    <button type="button" class="act" id="plan-btn" data-i18n="planBtn"></button>
    <button type="button" class="ghost" id="demo-btn" data-i18n="loadDemo"></button>
  </div>
  <div class="err" id="err"></div>
</section>

<p class="limits" data-i18n="limits"></p>
<footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1549-lang") || "en";
if (!I18N[lang]) lang = "en";
var current = null;
var SITUATIONS = ["first-time","regular","transfer","regularization","young-optional","senior-optional","abroad"];
var DOCS = ["photo-id","proof-of-residence","voter-title","birth-certificate","proof-of-new-residence","fine-receipt","previous-title","passport-or-consular","polling-place-note","justification-form"];
function t(k){ return I18N[lang][k] || k; }
function key(prefix, id){ return prefix + "_" + id.replace(/-/g, "_"); }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function whenText(m){
  if (m.daysFromReference === 0) return t("todayWord");
  if (m.daysFromReference > 0) return t("inDays").replace("{n}", m.daysFromReference);
  return t("daysAgo").replace("{n}", -m.daysFromReference);
}
function polar(cx, cy, r, deg){ var a = (deg - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
function arc(cx, cy, r, a0, a1){
  var p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
  var large = (a1 - a0) > 180 ? 1 : 0;
  return "M " + p0[0].toFixed(1) + " " + p0[1].toFixed(1) +
    " A " + r + " " + r + " 0 " + large + " 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1);
}
function wheelSvg(p){
  var ms = p.milestones, n = ms.length, cx = 190, cy = 190, r = 138;
  var seg = 360 / n, parts = [];
  parts.push('<svg width="380" height="380" viewBox="0 0 380 380" role="img" aria-label="ballot calendar wheel">');
  parts.push('<circle cx="190" cy="190" r="172" fill="none" stroke="#26502f" stroke-width="2"/>');
  for (var i = 0; i < n; i++){
    var m = ms[i], a0 = i * seg + 3, a1 = (i + 1) * seg - 3;
    var color = m.id === "election-day" ? "#4ade80" : m.status === "past" ? "#33513a" : m.status === "today" ? "#facc15" : "#22c55e";
    parts.push('<path d="' + arc(cx, cy, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="' + (m.id === "election-day" ? 34 : 24) + '" stroke-linecap="round" opacity="' + (m.status === "past" ? 0.55 : 0.95) + '"/>');
    var mid = polar(cx, cy, r, (a0 + a1) / 2);
    parts.push('<circle cx="' + mid[0].toFixed(1) + '" cy="' + mid[1].toFixed(1) + '" r="5" fill="#071009"/>');
    var lp = polar(cx, cy, 168, (a0 + a1) / 2);
    parts.push('<text x="' + lp[0].toFixed(1) + '" y="' + lp[1].toFixed(1) + '" fill="#9dbfa6" font-size="11" text-anchor="middle">' + m.date.slice(5) + '</text>');
  }
  parts.push('<circle cx="190" cy="190" r="96" fill="rgba(10,26,15,.85)" stroke="#26502f" stroke-width="2"/>');
  parts.push('<text x="190" y="182" fill="#4ade80" font-size="58" font-weight="850" text-anchor="middle">' + p.summary.daysUntilElection + '</text>');
  parts.push('<text x="190" y="210" fill="#9dbfa6" font-size="14" text-anchor="middle">' + esc(t("daysUntil")) + '</text>');
  parts.push('<text x="190" y="234" fill="#e9f9ee" font-size="15" font-weight="700" text-anchor="middle">' + p.electionDate + '</text>');
  parts.push('</svg>');
  return parts.join("");
}
function render(p){
  current = p;
  document.getElementById("st-days").textContent = p.summary.daysUntilElection;
  document.getElementById("st-election").textContent = p.electionDate;
  document.getElementById("st-next").textContent = p.summary.nextMilestoneId
    ? t(key("m", p.summary.nextMilestoneId)) : "—";
  document.getElementById("st-ready").textContent = p.summary.readinessPct + "%";
  document.getElementById("ready-meter").style.width = p.summary.readinessPct + "%";
  var ub = document.getElementById("urgent");
  ub.textContent = t("urgent"); ub.className = "alertbar" + (p.summary.urgent ? " show" : "");
  document.getElementById("wheel").innerHTML = wheelSvg(p);
  document.getElementById("regnote").textContent =
    (p.summary.registrationOpen ? t("regOpen") : t("regClosed")) +
    (p.votingOptional ? " · " + t("optionalVoting") : "");
  document.getElementById("timeline").innerHTML = p.milestones.map(function(m){
    return '<div class="row ' + m.status + '"><span class="date">' + m.date + '</span>' +
      '<span class="lab">' + esc(t(key("m", m.id)) === key("m", m.id) ? m.label : t(key("m", m.id))) + '</span>' +
      '<span class="badge ' + m.status + '">' + t("st_" + m.status) + '</span>' +
      '<span class="when">' + whenText(m) + '</span></div>';
  }).join("");
  document.getElementById("checklist").innerHTML = p.checklist.map(function(c){
    return '<div class="doc' + (c.have ? " have" : c.required ? " miss-req" : "") + '">' +
      '<span class="box">' + (c.have ? "✓" : "") + '</span>' +
      '<span class="lab">' + esc(t(key("doc", c.id))) + '</span>' +
      '<span class="badge">' + t(c.required ? "required" : "optional") + '</span>' +
      '<span class="badge ' + (c.have ? "upcoming" : "") + '">' + t(c.have ? "have" : "missing") + '</span></div>';
  }).join("");
  document.getElementById("recs").innerHTML = p.summary.recommendations.map(function(r){
    return "<li>" + esc(t("rec_" + r.replace(/-/g, "_"))) + "</li>";
  }).join("");
}
function buildForm(){
  var sel = document.getElementById("f-situation");
  var prevSit = sel.value || "transfer";
  sel.innerHTML = SITUATIONS.map(function(s){
    return '<option value="' + s + '">' + esc(t(key("sit", s))) + '</option>';
  }).join("");
  sel.value = prevSit;
  var checked = {};
  document.querySelectorAll("#f-docs input").forEach(function(i){ checked[i.value] = i.checked; });
  if (!Object.keys(checked).length) checked = { "photo-id": true, "previous-title": true };
  document.getElementById("f-docs").innerHTML =
    '<span style="width:100%;color:var(--muted);font-size:13px">' + esc(t("fDocuments")) + '</span>' +
    DOCS.map(function(d){
      return '<label><input type="checkbox" value="' + d + '"' + (checked[d] ? " checked" : "") + '> ' +
        esc(t(key("doc", d))) + '</label>';
    }).join("");
}
function applyLang(next){
  lang = next;
  localStorage.setItem("ara1549-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-lang]").forEach(function(b){
    b.className = b.getAttribute("data-lang") === lang ? "on" : "";
  });
  buildForm();
  if (current) render(current);
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ applyLang(b.getAttribute("data-lang")); });
});
function loadDemo(){
  document.getElementById("err").textContent = "";
  fetch("/api/demo").then(function(r){ return r.json(); }).then(render)
    .catch(function(){ document.getElementById("err").textContent = t("error"); });
}
document.getElementById("demo-btn").addEventListener("click", loadDemo);
document.getElementById("plan-btn").addEventListener("click", function(){
  var docs = [];
  document.querySelectorAll("#f-docs input:checked").forEach(function(i){ docs.push(i.value); });
  var body = {
    electionDate: document.getElementById("f-election").value,
    referenceDate: document.getElementById("f-reference").value,
    situation: document.getElementById("f-situation").value,
    documentsHave: docs,
    offsets: { "registration-close": Number(document.getElementById("f-regoffset").value) }
  };
  fetch("/api/plan", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(body) })
    .then(function(r){ if (!r.ok) throw new Error("bad"); return r.json(); })
    .then(function(p){ document.getElementById("err").textContent = ""; render(p); })
    .catch(function(){ document.getElementById("err").textContent = t("error"); });
});
applyLang(lang);
loadDemo();
</script>
</body>
</html>
`;
}
