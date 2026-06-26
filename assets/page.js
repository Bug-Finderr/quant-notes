/* Shared behaviour for all notes pages: theme, KaTeX, Mermaid, TOC, progress.
   Loaded as a CLASSIC script so the pages also work when opened via file://
   (Chrome blocks ES-module <script> over file://). Mermaid is pulled on demand
   with a dynamic import(), which IS allowed from a classic script. */
let _mermaid = null;
async function loadMermaid() {
  if (!_mermaid) _mermaid = (await import("https://cdn.jsdelivr.net/npm/mermaid@11.16.0/dist/mermaid.esm.min.mjs")).default;
  return _mermaid;
}

/* ---------- Theme ---------- */
const root = document.documentElement;
const stored = localStorage.getItem("qm-theme");
const initial = stored || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.setAttribute("data-theme", initial);

function mermaidTheme() {
  return root.getAttribute("data-theme") === "dark" ? "dark" : "neutral";
}

function setTheme(t) {
  root.setAttribute("data-theme", t);
  localStorage.setItem("qm-theme", t);
  const btn = document.querySelector(".theme-toggle");
  if (btn) btn.textContent = t === "dark" ? "☀" : "☾";
  renderMermaid();
}

/* ---------- KaTeX ---------- */
function renderMath() {
  const fn = window.renderMathInElement;
  if (!fn) { setTimeout(renderMath, 60); return; }
  fn(document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
      { left: "\\(", right: "\\)", display: false },
      { left: "\\[", right: "\\]", display: true },
    ],
    throwOnError: false,
    macros: { "\\R": "\\mathbb{R}", "\\E": "\\mathbb{E}", "\\Var": "\\operatorname{Var}", "\\Cov": "\\operatorname{Cov}" },
  });
  fixLiteralDollars();
}

/* KaTeX leaves an escaped "\$" (literal dollar written in prose) as a visible
   backslash. After rendering, convert any remaining "\$" in text nodes that are
   NOT inside rendered math back to a plain "$". */
function fixLiteralDollars() {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && n.parentElement.closest(".katex")) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const nodes = [];
  let n;
  while ((n = walk.nextNode())) nodes.push(n);
  nodes.forEach((node, i) => {
    let v = node.nodeValue;
    if (v.includes("\\$")) v = v.replace(/\\\$/g, "$");                       // escaped dollar inside one node
    if (/\\$/.test(v) && nodes[i + 1] && nodes[i + 1].nodeValue.startsWith("$"))
      v = v.replace(/\\$/, "");                                               // split artifact: trailing "\" before a "$" in the next node
    if (v !== node.nodeValue) node.nodeValue = v;
  });
}

/* ---------- Mermaid ---------- */
async function renderMermaid() {
  const nodes = [...document.querySelectorAll(".mermaid")];
  if (!nodes.length) return;
  let mermaid;
  try { mermaid = await loadMermaid(); } catch (e) { console.warn("mermaid load failed", e); return; }
  nodes.forEach((n) => {
    if (!n.dataset.src) n.dataset.src = n.textContent.trim();
    n.innerHTML = n.dataset.src;
    n.removeAttribute("data-processed");
  });
  mermaid.initialize({
    startOnLoad: false,
    theme: mermaidTheme(),
    securityLevel: "loose",
    fontFamily: "Inter, sans-serif",
    flowchart: { curve: "basis", htmlLabels: true, padding: 14 },
    themeVariables: { fontSize: "15px" },
  });
  try { await mermaid.run({ nodes }); } catch (e) { console.warn("mermaid", e); }
}

/* ---------- Auto TOC + scrollspy ---------- */
function slug(s) { return s.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-|-$/g, ""); }
function buildToc() {
  const toc = document.querySelector(".toc");
  const content = document.querySelector(".content");
  if (!toc || !content) return;
  const heads = [...content.querySelectorAll("h2, h3")];
  heads.forEach((h) => { if (!h.id) h.id = slug(h.textContent); });
  toc.innerHTML = heads
    .map((h) => `<li class="${h.tagName === "H3" ? "sub" : ""}"><a href="#${h.id}">${h.textContent}</a></li>`)
    .join("");
  const links = [...toc.querySelectorAll("a")];
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.remove("active"));
        byId.get(e.target.id)?.classList.add("active");
      }
    });
  }, { rootMargin: "-72px 0px -70% 0px", threshold: 0 });
  heads.forEach((h) => obs.observe(h));
}

/* ---------- Reading progress ---------- */
function progress() {
  const bar = document.querySelector(".progress-bar");
  if (!bar) return;
  const h = document.documentElement;
  const max = h.scrollHeight - h.clientHeight;
  bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
}

/* ---------- Boot ---------- */
function boot() {
  const btn = document.querySelector(".theme-toggle");
  if (btn) {
    btn.textContent = root.getAttribute("data-theme") === "dark" ? "☀" : "☾";
    btn.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));
  }
  buildToc();
  renderMath();
  renderMermaid();
  progress();
  addEventListener("scroll", progress, { passive: true });
}

if (document.readyState !== "loading") boot();
else addEventListener("DOMContentLoaded", boot);
