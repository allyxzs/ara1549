# Changelog

## 1.0.0 — 2026-12-18

- First release: ARA 1549 Election Calendar BR, family 15xx
  Justiça, Direitos & Sociedade.
- Voter milestones at configurable day offsets from an informed
  election date (registration/transfer closing, campaign start,
  polling-place check, election day, possible second round,
  justification window), custom milestones, document checklist per
  voter situation (first-time, regular, transfer, regularization,
  16–17, over 70, abroad), readiness percentage and days remaining.
- Explicit honest disclaimer: deadlines are configurable estimates
  and do not replace the TSE, the TRE or the cartório eleitoral.
- CLI: `demo`, `plan <eleicao.json>`, `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:15490 (`/api/health`, `/api/demo`,
  `POST /api/plan`) and a trilingual ballot-calendar-wheel page
  (EN default, PT, ES) with a saved language preference.
- Deterministic demo (fictional transfer voter, election 2026-10-04,
  reference 2026-04-15) and chart.
