import { test } from "node:test";
import assert from "node:assert/strict";
import { planejar, ErroEleicao, DISCLAIMER } from "../src/eleicao.ts";
import { executarDemo, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo: transfer voter, exact milestone dates from 2026-10-04", () => {
  const p = executarDemo();
  assert.equal(p.electionDate, "2026-10-04");
  assert.equal(p.referenceDate, "2026-04-15");
  assert.equal(p.situation, "transfer");
  assert.equal(p.summary.daysUntilElection, 172);
  const byId = Object.fromEntries(p.milestones.map((m) => [m.id, m]));
  assert.equal(byId["registration-close"].date, "2026-05-07");
  assert.equal(byId["campaign-start"].date, "2026-08-15");
  assert.equal(byId["election-day"].date, "2026-10-04");
  assert.equal(byId["second-round"].date, "2026-10-25");
  assert.equal(byId["justification-deadline"].date, "2026-12-03");
  assert.equal(p.summary.nextMilestoneId, "registration-close");
  assert.equal(p.summary.daysToNextMilestone, 22);
  assert.equal(p.summary.registrationOpen, true);
});

test("demo checklist: missing proof of new residence, 50% readiness", () => {
  const p = executarDemo();
  assert.deepEqual(p.summary.missingRequired, ["proof-of-new-residence"]);
  assert.equal(p.summary.readinessPct, 50);
  assert.equal(p.summary.requiredTotal, 2);
  assert.ok(p.summary.recommendations.includes("gather-documents"));
  assert.ok(p.summary.recommendations.includes("act-before-registration-close"));
  assert.equal(p.summary.urgent, true); // missing doc + closing within 30d
});

test("configurable offsets and custom milestones shift dates", () => {
  const p = planejar({
    electionDate: "2026-10-04", referenceDate: "2026-10-04", situation: "regular",
    documentsHave: ["photo-id"],
    offsets: { "registration-close": -151 },
    customMilestones: [{ id: "family-trip", label: "Family trip", offsetDays: -14 }],
  });
  const byId = Object.fromEntries(p.milestones.map((m) => [m.id, m]));
  assert.equal(byId["registration-close"].date, "2026-05-06");
  assert.equal(byId["family-trip"].date, "2026-09-20");
  assert.equal(byId["family-trip"].label, "Family trip");
  assert.equal(byId["election-day"].status, "today");
  assert.equal(p.summary.daysUntilElection, 0);
  assert.equal(p.summary.readinessPct, 100);
});

test("situations drive the checklist; optional voting flagged", () => {
  const first = planejar({ electionDate: "2028-10-01", referenceDate: "2028-01-10",
    situation: "first-time", documentsHave: [] });
  assert.deepEqual(first.summary.missingRequired, ["photo-id", "proof-of-residence"]);
  const young = planejar({ electionDate: "2028-10-01", referenceDate: "2028-01-10",
    situation: "young-optional", documentsHave: ["photo-id", "proof-of-residence"] });
  assert.equal(young.votingOptional, true);
  assert.equal(young.summary.readinessPct, 100);
  const abroad = planejar({ electionDate: "2028-10-01", referenceDate: "2028-01-10",
    situation: "abroad", documentsHave: ["photo-id"] });
  assert.deepEqual(abroad.summary.missingRequired, ["passport-or-consular"]);
});

test("after the election: past milestones and justification advice", () => {
  const p = planejar({ electionDate: "2026-10-04", referenceDate: "2026-11-01",
    situation: "regular", documentsHave: ["photo-id"] });
  assert.ok(p.summary.daysUntilElection < 0);
  assert.equal(p.summary.nextMilestoneId, "justification-deadline");
  assert.ok(p.summary.recommendations.includes("justify-or-regularize"));
  assert.equal(p.summary.registrationOpen, false);
});

test("disclaimer is explicit about TSE/TRE/cartório estimates", () => {
  assert.match(DISCLAIMER, /configurable estimates/);
  assert.match(DISCLAIMER, /TSE/);
  assert.match(DISCLAIMER, /cartório eleitoral/);
  assert.match(relatorioDemo(), /does not|do not replace/);
});

test("invalid input is rejected", () => {
  assert.throws(() => planejar(null), ErroEleicao);
  assert.throws(() => planejar({ electionDate: "04/10/2026" }), ErroEleicao);
  assert.throws(() => planejar({ electionDate: "2026-02-30" }), ErroEleicao);
  assert.throws(() => planejar({ electionDate: "2026-10-04", situation: "alien" }), ErroEleicao);
  assert.throws(() => planejar({ electionDate: "2026-10-04", documentsHave: ["rg"] }), ErroEleicao);
  assert.throws(() => planejar({ electionDate: "2026-10-04", offsets: { nope: -1 } }), ErroEleicao);
  assert.throws(() => planejar({ electionDate: "2026-10-04", offsets: { "election-day": 1.5 } }), ErroEleicao);
  assert.throws(() => planejar({ electionDate: "2026-10-04",
    customMilestones: [{ id: "election-day", label: "x", offsetDays: 0 }] }), ErroEleicao);
});

test("grafico is deterministic and shows the timeline", () => {
  const a = gerarGrafico();
  assert.equal(a, gerarGrafico());
  assert.match(a, /ARA 1549/);
  assert.match(a, /2026-10-04/);
  assert.match(a, /#4ade80/);
  assert.match(a, /TSE\/TRE/);
});
