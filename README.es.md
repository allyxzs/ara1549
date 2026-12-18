# ARA 1549 · Calendario Electoral BR

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1549 Calendario Electoral BR](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1549" width="96" align="left">

**Tu año electoral en una rueda de urna: hitos del votante contados
desde la fecha de elección que informes, más una lista de documentos
para tu situación, calculado localmente.**

ARA 1549 es un calendario electoral, planificador de plazos del
votante y de documentos para votantes brasileños. Informa la fecha de
la elección, una fecha de referencia ("hoy") y tu situación — primer
título, regular, transferencia, regularización, 16–17 años, más de 70
o exterior — y deriva hitos en desplazamientos de días configurables
(cierre de registro/transferencia, revisión de la situación del
título, inicio de la campaña, confirmación del lugar de votación,
plan de viaje/ausencia, día de la elección, posible 2ª vuelta,
ventana de justificación, regularización), muestra el próximo hito y
los días restantes, y mide qué tan listos están tus documentos. Todo
funciona en tu máquina: sin cuenta, sin telemetría, sin red externa,
cero dependencias (solo la biblioteca estándar de Node 22+).

> **Advertencia honesta:** los plazos aquí son **estimaciones
> configurables solo para planificación**. **No** reemplazan al
> **TSE**, a tu **TRE** ni al **cartório eleitoral**: confirma siempre
> las fechas oficiales en esos organismos antes de actuar.

<br clear="left">

![Página de la rueda-calendario de la urna](assets/print.png)

## Qué hace

- **Hitos desde tu fecha de elección**: nueve hitos estándar del
  votante en desplazamientos relativos al día de la elección (−150,
  −120, −50, −30, −7, 0, +21, +60, +90), cada uno fechado, marcado
  como pasó/hoy/en camino y contado en días desde tu referencia.
- **Estimaciones configurables**: sobrescribe cualquier desplazamiento
  (`"offsets":{"registration-close":-151}`) cuando salga el calendario
  oficial, y agrega tus propios hitos (viaje familiar, turno,
  cita de documento...).
- **Lista de documentos por situación**: primer título, regular,
  transferencia, regularización, opcional joven (16–17), opcional
  senior (más de 70) y exterior tienen documentos obligatorios y
  opcionales propios; marca lo que ya tienes y recibe porcentaje de
  preparación, lista de faltantes y alerta de urgencia.
- **Próximo paso siempre visible**: días hasta la elección, próximo
  hito con cuenta regresiva, estado de la ventana de registro y
  códigos de recomendación (reunir documentos, confirmar lugar,
  justificar...).
- **Página trilingüe de la rueda de la urna**: interfaz completa en
  inglés (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. El héroe es una
  rueda-calendario segmentada: un arco por hito, días hasta la
  elección en el centro, junto a la línea de tiempo y la lista. El
  formulario reconstruye el plan en vivo por la API local.

![Línea de tiempo de hitos, generada por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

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

El votante de la demo es ficticio; las fechas se calculan desde la
fecha de elección informada, no se buscan en ningún lado.

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript). Sin
instalación, sin dependencias.

```console
./bin/ara1549 demo                          # demo sin conexión
./bin/ara1549 demo --json                   # demo en JSON
./bin/ara1549 plan exemplo/eleicao.json     # plan desde un archivo JSON
./bin/ara1549 plan mi-plan.json --json      # plan completo en JSON
./bin/ara1549 grafico                       # imprime assets/grafico.svg
./bin/ara1549 serve                         # página en http://127.0.0.1:15490/
./bin/ara1549 --version
make check                                  # pruebas + diff del gráfico determinístico
```

JSON de entrada:

```json
{"electionDate":"2026-10-04","referenceDate":"2026-04-15",
 "situation":"transfer","documentsHave":["photo-id","previous-title"],
 "offsets":{"registration-close":-150},
 "customMilestones":[{"id":"family-trip","label":"Family trip","offsetDays":-14}]}
```

Situaciones: `first-time`, `regular`, `transfer`, `regularization`,
`young-optional`, `senior-optional`, `abroad`. Documentos conocidos:
`photo-id`, `proof-of-residence`, `voter-title`, `birth-certificate`,
`proof-of-new-residence`, `fine-receipt`, `previous-title`,
`passport-or-consular`, `polling-place-note`, `justification-form`.

## API local

El servidor escucha **solo en 127.0.0.1:15490**:

- `GET /` — página trilingüe de la rueda de la urna (EN predeterminado, PT, ES)
- `GET /api/health` → `{"ok":true,"agente":"ara1549","porta":15490}`
- `GET /api/demo` — el plan ficticio de la demo en JSON
- `POST /api/plan` — el cuerpo es el JSON de entrada; devuelve el plan

## Pruebas

```console
node --test tests/*.test.ts   # o: make test / make check
```

16 pruebas: fechas exactas de los hitos de la demo y cálculo de
preparación, desplazamientos configurables e hitos personalizados,
listas por situación, comportamiento post-elección, la advertencia
explícita TSE/TRE/cartório, validación de entrada, gráfico
determinístico, el contrato HTTP y la cobertura trilingüe
(diccionarios EN/PT/ES con el mismo conjunto de claves, HTML servido
con los tres + selector + `localStorage` + inglés predeterminado, y
los tres README enlazándose).

## Privacidad y límites honestos

- Local y privado: escucha solo en `127.0.0.1:15490`, sin red externa,
  sin CDN, sin telemetría, sin cuenta. Tus fechas y marcas de
  documentos nunca salen de esta máquina.
- **Los plazos son estimaciones configurables, no fechas oficiales.**
  No reemplazan al TSE, a tu TRE ni al cartório eleitoral; confirma
  cada fecha oficialmente, en especial el cierre de
  registro/transferencia y las ventanas de justificación, que varían
  por elección.
- La lista de documentos es ayuda de planificación, no una lista
  oficial de requisitos; quien decide lo que tu caso necesita es el
  cartório eleitoral.
- No busca nada: sin calendario oficial, sin consulta de título, sin
  datos de lugar de votación; razona solo sobre lo que informas.

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
