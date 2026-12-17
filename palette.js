"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const names = {all:"全部色板",categorical:"分类色板",sequential:"连续色阶",diverging:"发散色阶"};
  const data = window.ATLAS?.palettes || [];
  const existing = new Map();
  for (const p of data) {
    const sig = p.type + ":" + p.colors.map(c => c.toLowerCase()).join(",");
    if (!existing.has(sig)) existing.set(sig,{palette:p, aliases:[]});
    existing.get(sig).aliases.push(p.name);
  }
  const searchable = Array.from(existing.values());
  let selected = "all", limit = 24, timer;
  function make(tag, classes, text) {
    const n = document.createElement(tag);
    if (classes) n.className = classes;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function button(text, classes, cb) {
    const b = make("button",classes,text);
    b.type = "button"; b.addEventListener("click",cb);
    return b;
  }
  function toast(text) {
    clearTimeout(timer);
    const n = $("toast");
    n.textContent = text; n.hidden = false;
    timer = setTimeout(() => {n.hidden = true;},2400);
  }
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const focus = document.activeElement;
      const tmp = make("textarea","sr-only");
      tmp.value = text;
      tmp.setAttribute("readonly","");
      document.body.append(tmp);
      tmp.select();
      let ok = false;
      try {ok = document.execCommand("copy");} catch {}
      tmp.remove();
      focus?.focus?.({preventScroll:true});
      if (!ok) {toast("无法自动复制，请选择色值手动复制。");return;}
    }
    toast("已复制色值");
  }
  function card(p) {
    const item = make("article","palette-card");
    item.append(make("h3","",p.name),make("p","type-label",names[p.type] || p.type));
    const row = make("ul","swatches");
    row.setAttribute("aria-label","调色板色卡");
    for (const c of p.colors) {
      const li = make("li","swatch");
      if (/^#[a-f0-9]{6}$/i.test(c)) li.style.backgroundColor = c;
      li.title = c; li.setAttribute("aria-label",c); row.append(li);
    }
    item.append(row,make("div","hexvalues",p.colors.join(" · ")),make("p","",p.usage));
    const actions = make("div","palette-actions");
    actions.append(button("复制 HEX","text-action",() => copy(p.colors.join(", "))));
    if (String(p.url).startsWith("https://")) {
      const a = make("a","text-action","选色依据 ↗");
      a.href = p.url; a.target = "_blank"; a.rel = "noopener noreferrer"; actions.append(a);
    }
    item.append(actions);
    return item;
  }
  const normal = s => String(s).normalize("NFKC").toLowerCase().trim();
  function paint(next = false) {
    const oldCount = $("palette-list").childElementCount;
    const terms = normal($("palette-search").value).split(/\s+/).filter(Boolean);
    const floor = searchable.filter(({palette:p,aliases}) => {
      if (selected !== "all" && selected !== p.type) return false;
      const subject = normal([p.usage,p.colors.join(" "),...aliases].join(" "));
      return terms.every(q => subject.includes(q));
    }).map(({palette:p}) => p);
    const displayed = floor.slice(0,limit);
    if (next) $("palette-list").append(...displayed.slice(oldCount).map(card));
    else $("palette-list").replaceChildren(...displayed.map(card));
    $("palette-count").textContent = "显示 " + displayed.length + " / " + floor.length + " 个色板";
    $("palette-empty").hidden = floor.length > 0;
    $("palette-empty").textContent = data.length ? "没有匹配的色板。" : "色板数据未加载，请刷新页面。";
    $("palette-more").hidden = displayed.length >= floor.length;
    if (next) $("palette-list").children[oldCount]?.querySelector("button")?.focus();
  }
  for (const [id,name] of Object.entries(names)) {
    const b = button(name,"filter",() => {
      selected = id; limit = 24;
      for (const chip of $("palette-filters").children) chip.setAttribute("aria-pressed",String(chip === b));
      paint();
    });
    b.setAttribute("aria-pressed",String(id === selected));
    $("palette-filters").append(b);
  }
  $("palette-search").addEventListener("input",() => {limit = 24; paint();});
  $("palette-more").addEventListener("click",() => {limit += 24; paint(true);});
  paint();
})();
