(() => {
  const root = document.documentElement;
  const media = matchMedia("(prefers-color-scheme: dark)");
  let mode = "auto", ink = "graphite";
  try {
    mode = localStorage.getItem("portfolio-mode") || mode;
    ink = localStorage.getItem("portfolio-ink") || ink;
  } catch {}
  function apply() {
    root.dataset.mode = mode === "auto" ? (media.matches ? "dark" : "light") : mode;
    root.dataset.ink = ink;
  }
  apply();
  media.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    for (const id of ["mode", "ink"]) {
      const control = document.getElementById(id);
      control.value = id === "mode" ? mode : ink;
      control.addEventListener("change", () => {
        if (id === "mode") mode = control.value;
        else ink = control.value;
        apply();
        try { localStorage.setItem("portfolio-" + id, control.value); } catch {}
      });
    }
  });
})();
