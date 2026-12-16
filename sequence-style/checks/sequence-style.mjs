// Opens the built Mermaid in headless Chrome, draws real diagrams, and reads from the page what
// was drawn: colors, arrowheads, font weights, links and positions.
//
//   node sequence-style.mjs styles   classDef, class, style and :::name                (proof, #523)
//   node sequence-style.mjs text     bold and italic text                              (proof, #1844)
//   node sequence-style.mjs links    links in messages and notes                       (proof, #1279)
//   node sequence-style.mjs future   a participant that is created later, inside a box (proof, #5023)
//   node sequence-style.mjs stock    diagrams without the new syntax                   (guard)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const mode = process.argv[2];
const bundle = path.join(process.cwd(), "packages/mermaid/dist/mermaid.min.js");
if (!fs.existsSync(bundle)) {
  console.error("no built Mermaid at " + bundle + " (run the build first)");
  process.exit(2);
}
const browser = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
].find((c) => c && fs.existsSync(c));
if (!browser) {
  console.error("no Chrome/Chromium found; set CHROME");
  process.exit(2);
}

// These run in the page. `draw` gives the drawn SVG, or throws Mermaid's own error.
const tests = {
  async styles({ draw, css, same, message, box }) {
    const svg = await draw(`sequenceDiagram
      classDef hot fill:#fee2e2,stroke:#dc2626,color:#991b1b
      classDef calm fill:rgb(220, 252, 231),stroke:#16a34a
      participant A:::hot as Alice
      participant B
      participant C
      class B calm
      style C fill:#123456
      A->>B:::hot: fails
      B->>C: works
      Note over A,B:::calm: careful
      loop:::hot again
        A->>B: retry
      end`);
    same("participant with :::name", css(box(svg, "A"), "fill"), "rgb(254, 226, 226)");
    same("its border", css(box(svg, "A"), "stroke"), "rgb(220, 38, 38)");
    same("participant with a class line", css(box(svg, "B"), "fill"), "rgb(220, 252, 231)");
    same("participant with a style line", css(box(svg, "C"), "fill"), "rgb(18, 52, 86)");
    const lines = [...svg.querySelectorAll(".messageLine0")];
    const head = (line) => {
      const id = /#([^#)]+)\)/.exec(line.getAttribute("marker-end"))[1];
      return css(svg.querySelector(`[id="${id}"] path`), "fill");
    };
    same("arrow with a class", css(lines[0], "stroke"), "rgb(220, 38, 38)");
    same("its arrowhead", head(lines[0]), "rgb(220, 38, 38)");
    same("the text of the arrow", css(message(svg, "fails"), "fill"), "rgb(153, 27, 27)");
    same("the other arrow keeps its color", css(lines[1], "stroke") === css(lines[0], "stroke"), false);
    same("and its arrowhead", head(lines[1]) === head(lines[0]), false);
    same("note with a class", css(svg.querySelector("rect.note"), "fill"), "rgb(220, 252, 231)");
    same("loop with a class", css(svg.querySelector(".loopLine"), "stroke"), "rgb(220, 38, 38)");

    const bad = await draw(`sequenceDiagram
      participant A
      style A fill:url(https://example.com/x.svg#a)
      A->>A: x`);
    same("a style can't load anything", bad.outerHTML.includes("example.com"), false);
  },

  async text({ draw, css, same, part }) {
    const svg = await draw(`sequenceDiagram
      A->>B: one **bold** and *slanted* word
      Note over A,B: a **strong** note`);
    same("bold in a message", +css(part(svg, ".messageText", "bold"), "font-weight") >= 600, true);
    same("italic in a message", css(part(svg, ".messageText", "slanted"), "font-style"), "italic");
    same("bold in a note", +css(part(svg, ".noteText", "strong"), "font-weight") >= 600, true);
    same("the text has no stars", svg.querySelector(".messageText").textContent, "one bold and slanted word");
  },

  async links({ draw, same }) {
    const svg = await draw(`sequenceDiagram
      A->>B: see [the docs](https://example.com/a?b=1&c=2#part)
      Note over A,B: ask [us](mailto:help@example.com)
      A->>B: [no](javascript:alert(1))`);
    const links = [...svg.querySelectorAll("a")].map((a) => [a.textContent, a.getAttribute("href") ?? a.getAttribute("xlink:href")].join(" ")).sort();
    same("links", links.join(" | "), "the docs https://example.com/a?b=1&c=2#part | us mailto:help@example.com");
  },

  async future({ draw, same, box }) {
    const svg = await draw(`sequenceDiagram
      box Team
        participant A
        future participant W as Worker
      end
      participant B
      A->>B: first
      create participant W
      A->>W: start`);
    const at = (el) => el.getBoundingClientRect();
    const [a, b, w, area] = [box(svg, "A"), box(svg, "B"), box(svg, "W"), [...svg.querySelectorAll("rect.rect")].find((r) => at(r).width > 200)].map(at);
    same("the worker is drawn lower than the others", w.top > a.bottom, true);
    same("it is between Alice and Bob", a.right < w.left && w.right < b.left, true);
    same("it is inside the box", area.left < w.left && w.right < area.right, true);
    same("Bob is outside of the box", area.right <= b.left, true);
  },

  async stock({ draw, css, same, message }) {
    const svg = await draw(`sequenceDiagram
      participant style
      participant class as Class
      participant future
      box Aqua Team
        participant T
      end
      style->>class: 2 * 3 * 4 and f(*args, **kwargs)
      class-->>future: *.js, *.ts [not](a link)
      style guide->>T: color: red
      Note over style,class: a note
      loop every * minute
        style->>class: ping
      end
      create participant N
      T->>N: new
      N->>T:::std::move()`);
    const names = [...svg.querySelectorAll("text.actor")].map((t) => t.textContent);
    same("participants with the names of statements", ["style", "Class", "future", "T", "style guide", "N"].every((n) => names.includes(n)), true);
    const texts = [...svg.querySelectorAll(".messageText")].map((t) => t.textContent).join(" | ");
    same("stars and brackets stay", texts, "2 * 3 * 4 and f(*args, **kwargs) | *.js, *.ts [not](a link) | color: red | ping | new | ::std::move()");
    same("loop title", svg.querySelector(".loopText").textContent, "[every * minute]");
    same("no links", svg.querySelectorAll("a").length, 0);
    same("messages share one color", new Set([...svg.querySelectorAll(".messageLine0")].map((l) => css(l, "stroke"))).size, 1);
    same("messages share one arrowhead", new Set([...svg.querySelectorAll(".messageLine0")].map((l) => l.getAttribute("marker-end"))).size, 1);
    same("a message has normal weight", css(message(svg, "ping"), "font-weight"), "400");
    let error = "";
    try { await draw("sequenceDiagram\nA->>B hello"); } catch (e) { error = String(e.message); }
    same("a mistake is still an error, with its line", /line 2/.test(error), true);
  },
};
if (!tests[mode]) {
  console.error("usage: node sequence-style.mjs " + Object.keys(tests).join("|"));
  process.exit(2);
}

const inPage = async (test) => {
  const results = [];
  let count = 0;
  const same = (what, got, want) => results.push({ what, got: String(got), want: String(want) });
  const css = (el, property) => (el ? getComputedStyle(el).getPropertyValue(property) : "(not drawn)");
  const withText = (svg, selector, text) => [...svg.querySelectorAll(selector)].filter((t) => t.textContent.includes(text));
  const tools = {
    same, css,
    box: (svg, name) => svg.querySelector(`rect.actor-top[name="${name}"]`) ?? svg.querySelector(`rect.actor[name="${name}"]`),
    message: (svg, text) => withText(svg, ".messageText", text)[0],
    // the smallest element that has exactly this text
    part: (svg, selector, text) => [...svg.querySelectorAll(`${selector}, ${selector} *`)].filter((t) => t.textContent.trim() === text).pop(),
    draw: async (text) => {
      const { svg } = await mermaid.render("d" + count++, text);
      const holder = document.createElement("div");
      holder.innerHTML = svg;
      document.body.append(holder);
      return holder.querySelector("svg");
    },
  };
  try {
    mermaid.initialize({ startOnLoad: false });
    await test(tools);
  } catch (e) {
    results.push({ what: "the diagram is drawn", got: String(e.message ?? e).split("\n").slice(0, 4).join(" / "), want: "no error" });
  }
  return JSON.stringify(results);
};

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sequence-style-"));
const page = path.join(dir, "page.html");
const source = tests[mode].toString().replace(/^async \w+/, "async function");
fs.writeFileSync(page, `<!doctype html><meta charset="utf-8"><body><script src="${pathToFileURL(bundle)}"></script>`);
const profile = path.join(dir, "profile");
// --no-sandbox: a browser cannot start its own sandbox inside the operating-system sandbox this check runs in
const chrome = spawn(browser, ["--headless=new", "--no-sandbox", "--disable-gpu", "--disable-crash-reporter", "--disable-breakpad",
  "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-background-networking", "--disable-sync",
  "--window-size=1600,1200", "--user-data-dir=" + profile, "--remote-debugging-port=0", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
let log = "";
chrome.stderr.on("data", (data) => (log += data));
const end = (code, message) => {
  if (message) console.error(message);
  chrome.kill("SIGKILL");
  process.exit(code);
};
setTimeout(() => end(2, "no result after 60 seconds\n" + log.slice(-1500)), 60000);
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
let port;
while (!port) {
  if (chrome.exitCode !== null) end(2, "Chrome did not start\n" + log.slice(-1500));
  await sleep(50);
  try { port = fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {}
}
let target;
while (!target) {
  target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
  if (!target) await sleep(50);
}
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((open) => (socket.onopen = open));
const waiting = new Map();
const heard = {};
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) waiting.get(message.id)(message);
  else heard[message.method]?.();
};
const send = (method, params = {}) => new Promise((done) => {
  const id = waiting.size + 1;
  waiting.set(id, done);
  socket.send(JSON.stringify({ id, method, params }));
});
await send("Page.enable");
const loaded = new Promise((done) => (heard["Page.loadEventFired"] = done));
await send("Page.navigate", { url: pathToFileURL(page).href });
await loaded;
const { result, error } = await send("Runtime.evaluate", { expression: `(${inPage})(${source})`, awaitPromise: true, returnByValue: true });
if (typeof result?.result?.value !== "string") end(2, "the page gave no result: " + JSON.stringify(error ?? result));
let failed = 0;
for (const { what, got, want } of JSON.parse(result.result.value)) {
  const ok = got === want;
  failed += ok ? 0 : 1;
  console.log((ok ? "ok    " : "FAIL  ") + what + (ok ? ": " + got : ": expected " + want + ", got " + got));
}
end(failed ? 1 : 0);
