// Start switcher: marker slides to the chosen start (desktop), rows expand (mobile). Without JS every program is visible.
const root = document.querySelector<HTMLElement>("[data-levels]");
if (root) {
  const items = Array.from(root.querySelectorAll<HTMLElement>(".start"));
  const select = (i: number) => {
    items.forEach((it, k) => {
      const on = k === i;
      it.classList.toggle("is-active", on);
      it.querySelector(".start__btn")?.setAttribute("aria-expanded", String(on));
      if (on) it.querySelectorAll<HTMLElement>("[data-reveal]").forEach((r) => r.classList.add("is-visible"));
    });
    place();
  };
  const place = () => {
    const b = root.querySelector<HTMLElement>(".start.is-active .start__btn");
    if (!b) return;
    root.style.setProperty("--y", `${b.offsetTop}px`);
  };
  items.forEach((it, k) => it.querySelector(".start__btn")?.addEventListener("click", () => select(k)));
  document.querySelectorAll<HTMLElement>("[data-start]").forEach((a) =>
    a.addEventListener("click", () => select(Number(a.dataset.start))));
  addEventListener("resize", place);
  document.fonts?.ready.then(place);
  select(0);
}
