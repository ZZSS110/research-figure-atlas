"use strict";
(() => {
  const key = "figure-atlas-theme-v1";
  const modes = new Set(["system","light","dark"]);
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");
  function read() {
    try {
      const value = localStorage.getItem(key);
      if (modes.has(value)) return value;
    } catch {}
    return "system";
  }
  let mode = read();
  function paint() {
    const real = mode === "system" ? (scheme.matches ? "dark" : "light") : mode;
    document.documentElement.dataset.theme = real;
    document.documentElement.dataset.themeMode = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",real === "dark" ? "#151e19" : "#f6f7f2");
    const choice = document.getElementById("theme-choice");
    if (choice) choice.value = mode;
    const label = document.getElementById("theme-display");
    if (label) label.textContent = {system:"跟随系统",light:"浅色",dark:"暗色"}[mode];
  }
  paint();
  if (scheme.addEventListener) scheme.addEventListener("change",paint);
  else if (scheme.addListener) scheme.addListener(paint);
  document.addEventListener("DOMContentLoaded",() => {
    paint();
    document.getElementById("theme-choice")?.addEventListener("change",(event) => {
      mode = modes.has(event.target.value) ? event.target.value : "system";
      try {
        if (mode === "system") localStorage.removeItem(key);
        else localStorage.setItem(key,mode);
      } catch {}
      paint();
    });
  },{once:true});
  window.addEventListener("storage",(ev) => {
    if (ev.key === key || ev.key === null) {mode = read(); paint();}
  });
})();
