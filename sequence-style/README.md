<!-- modjolt:generated start -->

# mermaid-js/mermaid: I want sequence diagrams in Mermaid that I can style: colors for…

**ModJolt**

A community mod. Not reviewed by ModJolt. Not endorsed by mermaid.

I want sequence diagrams in Mermaid that I can style: colors for participants, arrows, notes and frames with classDef, class, style and :::name, bold and italic text, links in messages and notes, and participants that are created later inside a box (mermaid-js/mermaid#523, #1844, #1279, #5023)

![Typing in the diagram text on the left; on the right the arrow turns red, the participants, loop and note get colors, text turns bold and italic, a link appears, and a worker is created later inside i](evidence/sequence-style.gif)

_Typing in the diagram text on the left; on the right the arrow turns red, the participants, loop and note get colors, text turns bold and italic, a link appears, and a worker is created later inside i (mod content `a0addfd6d91b`, 2026-12-16)._

## Use

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** There is no link to paste. The request appears when the mod is published. Until then this copy is the mod.

To run it yourself: approve it in your own terminal, then `modjolt use`.

Nothing from the mod runs until you approve it in your own terminal. ModJolt is tested with Node.js 20, 22 and 24.

## Share

Nothing is sent until you approve a publish plan in your own terminal. The repository would be under your GitHub account. The description would not call it an official ModJolt mod.

## Where it runs, and what was checked

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. The checks ran the app on the host. | Code: commit `9667c1be1b07` (from tag `mermaid@12.4.1`), mod content `a0addfd6d91b`. Environment: macOS 27.3 (Apple silicon), on the host. Checks: styles passed, text-marks passed, links passed, future-participant passed, stock-unchanged passed. Date: 2026-12-16. ModJolt 0.4.0-rc.6. |
| Linux | Not recorded. | Not recorded. |

ModJolt has not reviewed this mod. The author's own verification is not assumed: ModJolt runs every check again on your machine when you import it. The checks ran with Node 22.22.1.

## What it does and does not do

It changes these files of mermaid-js/mermaid at commit `9667c1be1b07` (from tag `mermaid@12.4.1`):

- `packages/mermaid/src/diagrams/sequence/parser/sequenceDiagram.jison`
- `packages/mermaid/src/diagrams/sequence/sequenceDb.ts`
- `packages/mermaid/src/diagrams/sequence/sequenceDiagram.ts`
- `packages/mermaid/src/diagrams/sequence/sequenceRenderer.ts`
- `packages/mermaid/src/diagrams/sequence/sequenceStyles.spec.ts`
- `packages/mermaid/src/diagrams/sequence/sequenceStyles.ts`
- `packages/mermaid/src/diagrams/sequence/sequenceText.ts`
- `packages/mermaid/src/diagrams/sequence/svgDraw.js`
- `packages/mermaid/src/diagrams/sequence/types.ts`
- `packages/mermaid/src/docs/syntax/sequenceDiagram.md`
- `packages/mermaid/src/utils.ts`

| Check | What it shows | Command |
|---|---|---|
| `styles` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/sequence-style.mjs" styles` |
| `text-marks` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/sequence-style.mjs" text` |
| `links` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/sequence-style.mjs" links` |
| `future-participant` | proof: failed without the mod, passed with it | `node "$MODJOLT_CHECKS/sequence-style.mjs" future` |
| `stock-unchanged` | guard: passed with and without the mod | `node "$MODJOLT_CHECKS/sequence-style.mjs" stock` |

The app's own tests: run by the author with this mod (`modjolt test`): the app's own tests pass with your mods.

Flagged by the automatic screen (shown again before you approve):

- runs other programs or evaluates code (packages/mermaid/src/diagrams/sequence/sequenceDb.ts, packages/mermaid/src/diagrams/sequence/sequenceStyles.ts)
- names a new network address: www.w3.org (packages/mermaid/src/diagrams/sequence/sequenceStyles.ts)
- names a new network address: mermaid.js.org (packages/mermaid/src/docs/syntax/sequenceDiagram.md)

It does not touch your existing copies of mermaid or their data: your agent fetches a fresh copy. Undo restores code, not data the app stored while the mod ran. A check proves the behaviour it tests, not that the code is safe.

**Safety.** Someone else's code. Its checks, dependency install and build then run in the operating system's sandbox and with no network (the dependency download alone reaches package registries, and runs no scripts; the dependencies' install scripts, the app's own lifecycle scripts such as `prepare`, and builds then run sandboxed without network). The app then runs with your own rights.

## Licence

- Upstream: [mermaid-js/mermaid](https://github.com/mermaid-js/mermaid), MIT; its licence file: [UPSTREAM-LICENSE](UPSTREAM-LICENSE) (`LICENSE`). The change follows the upstream licence.
- This repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)), unless their creator says otherwise.
- This mod: ModJolt
- Independent of the mermaid-js/mermaid project. Licence notices stay if the credit below is removed.

<!-- modjolt:generated end -->

Made with [ModJolt](https://github.com/modjolt/modjolt). This line may be removed. The licence notice stays.
