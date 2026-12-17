# Mermaid sequence diagrams with colors, bold text and links

> **Archived on 2026-12-17.** This mod was made for Mermaid 12.4.1 and was not moved to [Mermaid 13](https://github.com/mermaid-js/mermaid/releases), which is out now. Mermaid 13 has bold text and links in sequence diagrams. For styling participants, follow [mermaid #7542](https://github.com/mermaid-js/mermaid/pull/7542). What is here stays available for people still on 12.4.1.

<!-- modjolt:generated start -->
<img src="images/modjolt-mark.png" alt="ModJolt" width="160">

**Official ModJolt mod.** Not endorsed by the Mermaid project.

![Typing in the diagram text on the left; on the right the arrow turns red, participants, loop and note get colors, text turns bold and italic, a link appears, and a worker is created later inside its box](images/sequence-style.gif)

**Try it now, nothing to install:** download [`mermaid-sequence-style.html`](https://github.com/modjolt/mermaid-sequence-style/releases/latest/download/mermaid-sequence-style.html) (6 MB) and open it in your browser. Write on the left, see the diagram on the right, save it as SVG or PNG. Your text stays on your computer.

For [Mermaid](https://github.com/mermaid-js/mermaid) **12.4.1**. It answers four open requests (votes counted on 2026-12-16):

- [Style parts of a sequence diagram](https://github.com/mermaid-js/mermaid/issues/523): 475 votes, open since 2017
- [Create a participant inside a box](https://github.com/mermaid-js/mermaid/issues/5023): 59 votes
- [The color of a note](https://github.com/mermaid-js/mermaid/issues/2079) and [the color of one arrow](https://github.com/mermaid-js/mermaid/issues/2687)

**Already on Mermaid 13?** It came out on 2026-12-16 and draws [bold text](https://github.com/mermaid-js/mermaid/issues/1844) and [links](https://github.com/mermaid-js/mermaid/issues/1279) in sequence diagrams by itself, so for those two you don't need this mod. Colors and `future participant` are not in 13.0.0: we ran the examples on this page in it on 2026-12-17. This mod is for 12.4.1 and does not work on 13 yet.

Diagrams without the new syntax are drawn exactly as before.

**Asked for in** [mermaid #523](https://github.com/mermaid-js/mermaid/issues/523) ([our answer](https://github.com/mermaid-js/mermaid/issues/523#issuecomment-7785381788)), [mermaid #5023](https://github.com/mermaid-js/mermaid/issues/5023), [mermaid #2079](https://github.com/mermaid-js/mermaid/issues/2079), [mermaid #2687](https://github.com/mermaid-js/mermaid/issues/2687).

## Install

**Runs on macOS.** Its checks need a browser, so they do not run on a Mac: ModJolt adds the mod and marks it NOT CHECKED ON THIS MAC. Not tried on Linux yet.

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** Paste:

```text
Give me mermaid-js/mermaid with this exact mod: https://github.com/modjolt/mermaid-sequence-style/tree/062499d56311abc9013b61e189dcffb99cb1cde0/sequence-style and nothing else. Use ModJolt from its Claude Code plugin; if ModJolt is not installed, stop and ask me to run /plugin install modjolt --marketplace modjolt/modjolt first. Use a fresh copy of the Mermaid version the mod names. Before the install, run modjolt config install "corepack pnpm install --frozen-lockfile --ignore-scripts" in that copy, and set the build command with modjolt config build to exactly this: node --import tsx --input-type=module -e "import { build } from 'esbuild'; const { defaultOptions, getBuildConfig } = await import('./.esbuild/util.ts'); const { packageOptions: p } = await import('./.build/common.ts'); const { generateLangium } = await import('./.build/generateLangium.ts'); await generateLangium(); for (const core of [false, true]) await build(getBuildConfig({ ...defaultOptions, options: p.parser, core })); await build(getBuildConfig({ ...defaultOptions, options: p.mermaid, format: 'iife', minify: true }))" (Mermaid's own build script also writes to a package.json, which ModJolt's isolation refuses). Show me what the mod changes and stop for my own approval before any third-party code runs. Then open the working app.
```

Nothing from the mod runs until you approve it in your own terminal. The link is pinned to commit `062499d56311abc9013b61e189dcffb99cb1cde0`.

## What it does and does not do

**Colors and lines.** The same words as in Mermaid's flowcharts:

| What | How |
|---|---|
| A participant | `participant A:::store as Orders` |
| Several participants | `class A,B store` |
| One participant, without a class | `style A fill:#ede9fe` |
| A message and its arrow | `A->>B:::fail: no answer` |
| A note | `Note over A,B:::warn: text` |
| A loop, alt, opt, par, critical, break, rect or box | `loop:::warn Up to 3 times` |

A class is one line anywhere in the diagram: `classDef fail stroke:#dc2626,color:#b91c1c`.

**Text.** `**bold**`, `*italic*` and `[a link](https://example.com)` in messages and notes. Stars that are not formatting stay stars: `2 * 3 * 4`, `**kwargs`.

**Created later, in a box.** Write `future participant W` inside the box, and `create participant W` where it starts. The word `future` is the one discussed with Mermaid's maintainers in the request.

**Use it in your own page.** [`mermaid.min.js`](https://github.com/modjolt/mermaid-sequence-style/releases/latest/download/mermaid.min.js) is Mermaid 12.4.1 with this mod, built from this patch. It takes the place of the `mermaid.min.js` you have.

**GitHub does not know this syntax.** GitHub draws diagrams with its own Mermaid, so a diagram with colors in a README shows an error there. Save the picture from the demo page and add that. Links in a picture in a README cannot be clicked.

**Work in Mermaid itself.** Mermaid has open pull requests for parts of this: [7542](https://github.com/mermaid-js/mermaid/pull/7542) and [6234](https://github.com/mermaid-js/mermaid/pull/6234) (colors of participants), [5705](https://github.com/mermaid-js/mermaid/pull/5705) (Markdown in notes), [6158](https://github.com/mermaid-js/mermaid/pull/6158) (links) and [7919](https://github.com/mermaid-js/mermaid/pull/7919) (`future`). `classDef`, `class`, `style` and `future` are written the same way here, so diagrams that use them for participants should keep working if those are merged. This mod was written separately and is not a replacement for that work.

**Limits.** Styles cannot change the size or the family of the font. Links in the titles of loops and other frames stay text. A style with `url(...)` is ignored, so a diagram cannot load something from elsewhere.

**Without ModJolt.** It is an ordinary patch. With Node.js 22:

```bash
git clone --depth 1 -b mermaid@12.4.1 https://github.com/mermaid-js/mermaid.git mermaid-sequence-style-app
cd mermaid-sequence-style-app
curl -fsSL https://raw.githubusercontent.com/modjolt/mermaid-sequence-style/main/sequence-style/patch.diff | git apply
corepack pnpm install --frozen-lockfile --ignore-scripts
corepack pnpm exec tsx .esbuild/build.ts --mermaid
```

The result is `packages/mermaid/dist/mermaid.min.js`.

**Tests.** The checks open the built Mermaid in Chrome, draw diagrams and read the colors, the text and the positions from the page. Each of the four abilities fails in plain Mermaid 12.4.1 and works with the mod. To see that nothing else changes, 396 diagrams from Mermaid's own tests, demos and documentation, plus one of ours, were drawn with both versions: every result was the same, character for character. Mermaid's own unit tests pass.

**Create.** Ask Claude to extend this mod and keep these checks. That stays on your machine until you share it.

**Share.** A mod you publish is a community mod under your name. It is not an official ModJolt mod.

## Checks and the tested code

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. Installed, built and the feature tried on a Mac, 2026-12-17, with ModJolt 0.4.0-rc.6. | Its checks need a browser and do not run on a Mac when you add the mod. They passed on the maintainers' Mac when the mod was saved, 2026-12-16. Code: Mermaid mermaid@12.4.1, mod tree `062499d56311abc9013b61e189dcffb99cb1cde0`. Evidence: `sequence-style/images/sequence-style.gif` in that tree. Checks: `styles`, `text-marks`, `links`, `future-participant` and `stock-unchanged`. |
| Linux | The app can run on Linux. | Not recorded. |

Checked with Node.js 22. The build makes one file, packages/mermaid/dist/mermaid.min.js, in a few seconds.

## Licence

Independent mod, not endorsed by the Mermaid project; the code change follows Mermaid's MIT licence ([UPSTREAM-LICENSE](sequence-style/UPSTREAM-LICENSE)); this repository's own files (checks, docs) are MIT ([LICENSE](LICENSE)).

Made with [ModJolt](https://github.com/modjolt/modjolt). Make the feature. Keep the change. Share the feature, not the fork.
<!-- modjolt:generated end -->
