/* Interactive grading for practice tests. Each .q has data-answer (0-based index
   into its .opt list, or comma-separated for multi-answer Part B). */
function initQuiz() {
  const qs = [...document.querySelectorAll(".q")];
  const total = qs.reduce((s, q) => s + (parseInt(q.dataset.marks || "1", 10)), 0);
  let answered = 0, earned = 0;
  const letters = ["A", "B", "C", "D", "E"];

  const sFill = document.querySelector(".s-fill");
  const sVal = document.querySelector(".s-val");
  const sCount = document.querySelector(".s-count");
  const finalBox = document.querySelector(".final-score");

  function refresh() {
    if (sVal) sVal.textContent = earned + " / " + total;
    if (sCount) sCount.textContent = answered + " / " + qs.length + " answered";
    if (sFill) sFill.style.width = (answered / qs.length) * 100 + "%";
    if (answered === qs.length && finalBox) {
      finalBox.classList.add("show");
      const pct = Math.round((earned / total) * 100);
      finalBox.querySelector(".big").textContent = pct + "%";
      finalBox.querySelector(".detail").textContent = `${earned} of ${total} marks · ${qs.length} questions`;
      finalBox.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  qs.forEach((q) => {
    const opts = [...q.querySelectorAll(".opt")];
    const correct = String(q.dataset.answer).split(",").map((n) => parseInt(n, 10));
    const list = q.querySelector(".opts");
    const sol = q.querySelector(".solution");
    const marks = parseInt(q.dataset.marks || "1", 10);
    opts.forEach((opt, i) => {
      if (!opt.querySelector(".mark")) {
        const m = document.createElement("span");
        m.className = "mark"; m.textContent = letters[i];
        opt.prepend(m);
      }
      opt.addEventListener("click", () => {
        if (list.classList.contains("locked")) return;
        list.classList.add("locked");
        answered++;
        const isRight = correct.includes(i);
        if (isRight) { opt.classList.add("correct"); earned += marks; }
        else { opt.classList.add("wrong"); }
        correct.forEach((c) => opts[c]?.classList.add("correct"));
        if (sol) sol.classList.add("show");
        refresh();
      });
    });
  });

  document.querySelector(".btn-reveal")?.addEventListener("click", () => {
    qs.forEach((q) => {
      const list = q.querySelector(".opts");
      if (list.classList.contains("locked")) return;
      list.classList.add("locked");
      const correct = String(q.dataset.answer).split(",").map((n) => parseInt(n, 10));
      [...q.querySelectorAll(".opt")].forEach((o, i) => { if (correct.includes(i)) o.classList.add("correct"); });
      q.querySelector(".solution")?.classList.add("show");
    });
    answered = qs.length; refresh();
  });

  document.querySelector(".btn-reset")?.addEventListener("click", () => location.reload());
  refresh();
}

if (document.readyState !== "loading") initQuiz();
else addEventListener("DOMContentLoaded", initQuiz);
