# ARA 1549 · Calendário Eleitoral BR

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1549 Calendário Eleitoral BR](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1549" width="96" align="left">

**Seu ano eleitoral numa roda de urna — marcos do eleitor contados a
partir da data de eleição que você informar, mais um checklist de
documentos para a sua situação, calculado localmente.**

O ARA 1549 é um calendário eleitoral, planejador de prazos do eleitor
e de documentos para eleitores brasileiros. Informe a data da
eleição, uma data de referência ("hoje") e sua situação — primeiro
título, regular, transferência, regularização, 16–17 anos, mais de 70
ou exterior — e ele deriva marcos em deslocamentos de dias
configuráveis (fechamento do alistamento/transferência, conferência da
situação do título, início da campanha, confirmação do local de
votação, plano de viagem/ausência, dia da eleição, possível 2º turno,
janela de justificativa, regularização), mostra o próximo marco e os
dias restantes, e mede o quanto seus documentos estão prontos. Tudo
roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+).

> **Ressalva honesta:** os prazos aqui são **estimativas configuráveis
> só para planejamento**. Eles **não** substituem o **TSE**, o seu
> **TRE** nem o **cartório eleitoral** — confirme sempre as datas
> oficiais nesses órgãos antes de agir.

<br clear="left">

![Página da roda-calendário da urna](assets/print.png)

## O que ele faz

- **Marcos a partir da sua data de eleição** — nove marcos padrão do
  eleitor em deslocamentos relativos ao dia da eleição (−150, −120,
  −50, −30, −7, 0, +21, +60, +90), cada um datado, marcado como
  passou/hoje/a caminho e contado em dias da sua data de referência.
- **Estimativas configuráveis** — sobrescreva qualquer deslocamento
  (`"offsets":{"registration-close":-151}`) quando o calendário
  oficial sair, e adicione seus próprios marcos (viagem em família,
  plantão, agendamento de documento...).
- **Checklist de documentos por situação** — primeiro título, regular,
  transferência, regularização, facultativo jovem (16–17), facultativo
  sênior (mais de 70) e exterior têm documentos obrigatórios e
  opcionais próprios; marque o que já tem e receba percentual de
  prontidão, lista do que falta e alerta de urgência.
- **Próximo passo sempre visível** — dias até a eleição, próximo marco
  com contagem, estado da janela de alistamento e códigos de
  recomendação (reunir documentos, confirmar local, justificar...).
- **Página trilíngue da roda da urna** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é uma roda-calendário
  segmentada: um arco por marco, dias até a eleição no centro, ao
  lado da linha do tempo e do checklist. O formulário remonta o plano
  ao vivo pela API local.

![Linha do tempo dos marcos, gerada pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1549 demo
ARA 1549 Election Calendar BR — demo (fictional voter)
Election: 2026-10-04 · Reference: 2026-04-15 · Situation: transfer
Days until election: 172 · Next milestone: registration-close in 22 day(s)
Document readiness: 50% (1/2 required) · missing: proof-of-new-residence

Milestones (configurable estimates):
  2026-05-07  Registration / transfer closing (estimate)       upcoming in 22d
  2026-10-04  Election day (1st round)                         upcoming in 172d
  2026-10-25  Possible second round                            upcoming in 193d
  ...
Recommendations: gather-documents, act-before-registration-close
Note: Deadlines are configurable estimates for planning only. They do not replace the TSE, your TRE or the electoral registry office (cartório eleitoral) — always confirm the official dates.
```

O eleitor da demo é fictício; as datas são calculadas da data de
eleição informada, não buscadas em lugar nenhum.

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Sem
instalação, sem dependências.

```console
./bin/ara1549 demo                          # demo offline
./bin/ara1549 demo --json                   # demo em JSON
./bin/ara1549 plan exemplo/eleicao.json     # plano de um arquivo JSON
./bin/ara1549 plan meu-plano.json --json    # plano completo em JSON
./bin/ara1549 grafico                       # imprime assets/grafico.svg
./bin/ara1549 serve                         # página em http://127.0.0.1:15490/
./bin/ara1549 --version
make check                                  # testes + diff do gráfico determinístico
```

JSON de entrada:

```json
{"electionDate":"2026-10-04","referenceDate":"2026-04-15",
 "situation":"transfer","documentsHave":["photo-id","previous-title"],
 "offsets":{"registration-close":-150},
 "customMilestones":[{"id":"family-trip","label":"Family trip","offsetDays":-14}]}
```

Situações: `first-time`, `regular`, `transfer`, `regularization`,
`young-optional`, `senior-optional`, `abroad`. Documentos conhecidos:
`photo-id`, `proof-of-residence`, `voter-title`, `birth-certificate`,
`proof-of-new-residence`, `fine-receipt`, `previous-title`,
`passport-or-consular`, `polling-place-note`, `justification-form`.

## API local

O servidor escuta **só em 127.0.0.1:15490**:

- `GET /` — página trilíngue da roda da urna (EN padrão, PT, ES)
- `GET /api/health` → `{"ok":true,"agente":"ara1549","porta":15490}`
- `GET /api/demo` — o plano fictício da demo em JSON
- `POST /api/plan` — corpo é o JSON de entrada acima; devolve o plano

## Testes

```console
node --test tests/*.test.ts   # ou: make test / make check
```

16 testes: datas exatas dos marcos da demo e conta de prontidão,
deslocamentos configuráveis e marcos personalizados, checklists por
situação, comportamento pós-eleição, a ressalva explícita
TSE/TRE/cartório, validação de entrada, gráfico determinístico, o
contrato HTTP e a cobertura trilíngue (dicionários EN/PT/ES com o
mesmo conjunto de chaves, HTML servido com os três + seletor +
`localStorage` + inglês padrão, e os três READMEs se linkando).

## Privacidade e limites honestos

- Local e privado: escuta só em `127.0.0.1:15490`, sem rede externa,
  sem CDN, sem telemetria, sem conta. Suas datas e marcações de
  documentos nunca saem desta máquina.
- **Os prazos são estimativas configuráveis, não datas oficiais.** Não
  substituem o TSE, o seu TRE nem o cartório eleitoral; confirme cada
  data oficialmente, em especial fechamento de alistamento/transferência
  e janelas de justificativa, que variam por eleição.
- O checklist de documentos é ajuda de planejamento, não lista oficial
  de exigências; quem decide o que o seu caso precisa é o cartório
  eleitoral.
- Ele não busca nada: sem calendário oficial, sem consulta de título,
  sem dados de local de votação — raciocina só sobre o que você informa.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
