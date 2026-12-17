"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const data = window.ATLAS || {entries: [], palettes: []};
  const entries = data.entries;
  const palettes = new Map(data.palettes.map((p) => [p.id, p]));
  const names = {categorical:"分类色板", sequential:"连续色阶", diverging:"发散色阶"};
  const typeOrder = ["categorical","sequential","diverging"];
  const categoryOrder = ["全部","分布","关系","差异","矩阵","多维"];
  const favoriteKey = "figure-atlas-favorites-v1";
  const viewKey = "figure-atlas-gallery-view-v1";
  const familyOf = (entry) => typeof entry.family === "string" && entry.family ? entry.family : entry.id;
  const families = new Map();
  for (const e of entries) {
    const group = familyOf(e);
    if (!families.has(group)) families.set(group, []);
    families.get(group).push(e);
  }
  const state = {category:"全部", domain:"all", family:"all", viewMode:"grouped", paletteFilter:"all", favoritesOnly:false, selected:null, variant:0, returnFocus:null, codeBlob:null, codeRequest:0};
  const codeCache = new Map();
  const dialog = $("detail");
  const search = $("search");
  const familySelect = $("family");
  const domainSelect = $("domain");
  const domainGroups = data.domainGroups || [];
  const domainPresent = new Set(entries.flatMap(e => e.domains || []));
  const results = $("results");
  const icon = (saved) => saved ? "★" : "☆";
  let favorites = readFavorites();
  let toastTimer;
  let navFromDialog = false;
  let activeView = null;
  let galleryScroll = 0;

  function readFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(favoriteKey) || "[]");
      return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : []);
    } catch {return new Set();}
  }
  function restoreView() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(viewKey) || "{}");
      if (typeof saved.query === "string") search.value = saved.query;
      if (saved.category === "全部" || entries.some((e) => e.category === saved.category)) state.category = saved.category;
      if (domainPresent.has(saved.domain)) state.domain = saved.domain;
      if (saved.family === "all" || families.has(saved.family)) state.family = saved.family;
      if (saved.viewMode === "grouped" || saved.viewMode === "expanded") state.viewMode = saved.viewMode;
    } catch {}
  }
  function persistView() {
    try {
      sessionStorage.setItem(viewKey, JSON.stringify({query:search.value, category:state.category, domain:state.domain, family:state.family, viewMode:state.viewMode}));
    } catch {}
  }
  function familyLead(group) {
    const members = families.get(group) || [];
    return members.find((entry) => entry.familyPrimary === true) || members.find((entry) => entry.id === group) || members[0];
  }
  function familyLabel(group) {
    const members = families.get(group) || [];
    const explicit = members.find((entry) => typeof entry.familyTitle === "string" && entry.familyTitle.trim());
    return explicit?.familyTitle || familyLead(group)?.title || group;
  }
  function paintFamilySelect() {
    const first = el("option","","全部图型");
    first.value = "all";
    const groups = new Map();
    for (const [family,members] of families) {
      const lead = familyLead(family);
      if (!groups.has(lead.category)) {
        const optionGroup = el("optgroup");
        optionGroup.label = lead.category;
        groups.set(lead.category,optionGroup);
      }
      const option = el("option","",familyLabel(family) + (members.length > 1 ? " · " + members.length + " 个示例" : ""));
      option.value = family;
      groups.get(lead.category).append(option);
    }
    familySelect.replaceChildren(first,...groups.values());
    familySelect.value = state.family;
    updateFamilyLabel();
  }
  function paintDomains() {
    const first = el("option","","全部研究领域");
    first.value = "all";
    const options = [first];
    for (const [label, values] of domainGroups) {
      const group = el("optgroup");
      group.label = label;
      for (const name of values) if (domainPresent.has(name)) {
        const n = entries.filter(e => e.domains?.includes(name)).length;
        const opt = el("option","",name + " (" + n + ")");
        opt.value = name;
        group.append(opt);
      }
      if (group.childElementCount) options.push(group);
    }
    domainSelect.replaceChildren(...options);
    domainSelect.value = state.domain;
  }
  function updateFamilyLabel() {
    $("family-display").textContent = familySelect.selectedOptions[0]?.textContent || "全部图型";
  }
  function el(tag, className, content) {
    const x = document.createElement(tag);
    if (className) x.className = className;
    if (content !== undefined) x.textContent = content;
    return x;
  }
  function button(label, className, tap) {
    const b = el("button",className,label);
    b.type = "button";
    b.addEventListener("click",tap);
    return b;
  }
  function external(label, href, className) {
    const a = el("a",className,label);
    let url;
    try {url = new URL(href); } catch {return el("span",className,label);}
    if (url.protocol !== "https:") return el("span",className,label);
    a.href = url.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }
  function download(label,path,filename) {
    const a = el("a","button secondary",label);
    a.href = path; a.download = filename;
    return a;
  }
  function pathFor(entry, variant, folder, ext) {
    return "./" + folder + "/" + encodeURIComponent(entry.id) + (variant ? "-alt" : "") + "." + ext;
  }
  function route() {
    const hash = location.hash.slice(1);
    if (hash.startsWith("plot/")) {
      try {
        const id = decodeURIComponent(hash.slice(5));
        const found = entries.find((e) => e.id === id);
        if (found && state.selected !== found) openPlot(found);
      } catch {}
    } else if (dialog.open) {
      navFromDialog = true;
      dialog.close();
    }
    const group = hash === "skill" ? "skill" : hash === "palettes" ? "palettes" : "gallery";
    const leavingSkill = activeView === "skill" && group !== "skill";
    if (group === "skill" && activeView !== "skill") galleryScroll = window.scrollY;
    for (const id of ["gallery","library","palettes"]) $(id).hidden = group === "skill";
    $("skill").hidden = group !== "skill";
    if (activeView !== group && group === "skill") {
      requestAnimationFrame(() => {
        if (location.hash !== "#skill") return;
        window.scrollTo({top:0, behavior:"instant"});
        $("skill-title").focus({preventScroll:true});
      });
    } else if (leavingSkill) {
      requestAnimationFrame(() => {
        if (location.hash === "#palettes" || location.hash === "#library") {
          const target = location.hash === "#palettes" ? "palettes" : "library";
          $(target).scrollIntoView({block:"start",behavior:"instant"});
        } else if (!location.hash.startsWith("#plot/")) {
          window.scrollTo({top:galleryScroll,behavior:"instant"});
        }
      });
    }
    activeView = group;
    for (const nav of ["gallery","palettes","skill"]) {
      const link = $("nav-" + nav);
      if (nav === group && (group !== "gallery" || !state.favoritesOnly)) link.setAttribute("aria-current","page");
      else link.removeAttribute("aria-current");
    }
    if (group === "skill") $("nav-favorites").setAttribute("aria-pressed","false");
    else $("nav-favorites").setAttribute("aria-pressed",String(state.favoritesOnly));
  }
  function paintSkill() {
    const skill = window.ATLAS_SKILL;
    if (!skill || typeof skill !== "object") {
      $("skill-content").append(el("p","skill-empty","暂时无法预览内容，请下载 SKILL.md。"));
      return;
    }
    if (typeof skill.title === "string" && skill.title.trim()) $("skill-title").textContent = skill.title;
    if (typeof skill.description === "string") $("skill-description").textContent = skill.description;
    if (Array.isArray(skill.items)) {
      for (const [index,item] of skill.items.entries()) {
        if (!item || typeof item.heading !== "string") continue;
        const section = el("section","skill-card");
        section.append(el("p","eyebrow","STEP " + String(index + 1).padStart(2,"0")));
        section.append(el("h2","",item.heading));
        if (typeof item.body === "string" && item.body.trim()) section.append(el("p","skill-body",item.body));
        if (Array.isArray(item.bullets) && item.bullets.length) {
          const bullets = el("ul");
          for (const point of item.bullets) if (typeof point === "string") bullets.append(el("li","",point));
          if (bullets.childElementCount) section.append(bullets);
        }
        $("skill-content").append(section);
      }
    }
    if (typeof skill.example === "string" && skill.example.trim()) {
      const example = el("section","skill-card skill-example");
      example.append(el("p","eyebrow","QUICK START"),el("h2","","可直接复制的启动提示"));
      const snippet = el("pre","skill-example-code",skill.example);
      snippet.tabIndex = 0;
      example.append(snippet,button("复制启动提示","button secondary",() => copyText(skill.example,"已复制启动提示")));
      $("skill-content").append(example);
    }
    if (Array.isArray(skill.refs)) {
      const links = el("ul","skill-links");
      for (const ref of skill.refs) {
        if (!ref || typeof ref.label !== "string" || typeof ref.url !== "string" || !ref.url.startsWith("https://")) continue;
        const li = el("li");
        li.append(external(ref.label + " ↗",ref.url));
        links.append(li);
      }
      if (links.childElementCount) {
        const sources = el("section","skill-card");
        sources.append(el("p","eyebrow","REFERENCES"),el("h2","","规范与工具参考"),links);
        $("skill-content").append(sources);
      }
    }
    if (typeof skill.markdown === "string" && skill.markdown.trim()) {
      $("skill-markdown").textContent = skill.markdown;
      $("skill-raw").hidden = false;
      const copy = $("skill-copy");
      copy.disabled = false;
      copy.addEventListener("click",() => copyText(skill.markdown,"已复制完整 Skill"));
    }
  }
  function normalize(value) {
    return String(value ?? "").normalize("NFKC").toLowerCase().replace(/[\p{Pd}_]/gu," ").replace(/\s+/g," ").trim();
  }
  function searchIndex(entry) {
    const source = entry.source || {};
    const members = families.get(familyOf(entry)) || [];
    const namedFamily = members.find((other) => typeof other.familyTitle === "string" && other.familyTitle.trim())?.familyTitle;
    const names = [entry.id,entry.title,entry.en].map(normalize);
    const aliases = (Array.isArray(entry.aliases) ? entry.aliases : [entry.aliases]).map(normalize).filter(Boolean);
    const haystack = normalize([...names,...aliases,namedFamily,entry.category,...(entry.domains || []),entry.summary,source.journal,source.title,source.panel].join(" "));
    return {names,aliases,haystack};
  }
  const indexes = new Map(entries.map((e) => [e.id,searchIndex(e)]));
  function matched(e, terms) {
    return (state.category === "全部" || e.category === state.category)
      && (state.domain === "all" || e.domains?.includes(state.domain))
      && (state.family === "all" || familyOf(e) === state.family)
      && (!state.favoritesOnly || favorites.has(e.id))
      && terms.every((q) => indexes.get(e.id).haystack.includes(q));
  }
  function searchRank(e,query,terms) {
    if (!query) return 0;
    const {names,aliases} = indexes.get(e.id);
    if (names.includes(query)) return 100;
    if (aliases.includes(query)) return 85;
    if (names.some((name) => name.includes(query))) return 70;
    if (terms.every((term) => names.some((name) => name.includes(term)))) return 60;
    if (aliases.some((alias) => alias.includes(query))) return 50;
    return 0;
  }
  function selectGalleryCards() {
    const query = normalize(search.value);
    const terms = query.split(" ").filter(Boolean);
    const found = entries.filter((e) => matched(e,terms));
    if (query) found.sort((a,b) => searchRank(b,query,terms) - searchRank(a,query,terms));
    const present = new Map();
    for (const e of found) {
      const key = familyOf(e);
      if (!present.has(key)) present.set(key,[]);
      present.get(key).push(e);
    }
    const grouped = state.viewMode === "grouped";
    const visible = grouped ? Array.from(present,([key, items]) => {
      const lead = familyLead(key);
      const stableLead = items.find((item) => item.id === lead?.id);
      if (stableLead && searchRank(stableLead,query,terms) === searchRank(items[0],query,terms)) return stableLead;
      return items[0];
    }) : found;
    return {found,present,grouped,visible};
  }
  function paintFilters() {
    const categories = categoryOrder.filter((category) => category === "全部" || entries.some((e) => e.category === category));
    for (const entry of entries) if (!categories.includes(entry.category)) categories.push(entry.category);
    $("filters").replaceChildren(...categories.map((name) => {
      const b = button(name,"filter",() => {
        state.category = name;
        for (const chip of $("filters").children) chip.setAttribute("aria-pressed",String(chip === b));
        persistView(); paintGallery();
      });
      b.setAttribute("aria-pressed",String(state.category === name));
      return b;
    }));
  }
  function reset() {
    search.value = "";
    state.category = "全部"; state.domain = "all"; state.family = "all"; state.favoritesOnly = false;
    domainSelect.value = state.domain;
    familySelect.value = state.family;
    updateFamilyLabel(); persistView(); paintFilters(); paintGallery(); route();
  }
  function paintGallery() {
    const {found,present,grouped,visible} = selectGalleryCards();
    $("library-title").textContent = state.favoritesOnly ? "已收藏的图例" : "图例";
    $("nav-favorites").setAttribute("aria-pressed",String(state.favoritesOnly));
    $("clear-search").hidden = search.value.length === 0;
    $("quick-cumulative").setAttribute("aria-pressed",String(normalize(search.value) === "累计曲线"));
    $("view-grouped").setAttribute("aria-pressed",String(grouped));
    $("view-expanded").setAttribute("aria-pressed",String(!grouped));
    $("view-expanded").textContent = "展开全部 " + found.length + " 个示例";
    $("view-note").textContent = grouped ?
      "每组显示一张匹配的入口图；打开可比较同组画法。" :
      "每个匹配示例独立显示。";
    $("result-count").textContent = grouped ?
      "显示 " + visible.length + " 组 · " + found.length + " 个匹配示例" :
      "显示 " + found.length + " / " + entries.length + " 个示例";
    $("empty").hidden = found.length > 0;
    const noFavorites = state.favoritesOnly && favorites.size === 0;
    $("empty-title").textContent = entries.length === 0 ? "图谱数据未能加载。" : noFavorites ? "还没有收藏的图。" : "没找到匹配的图。";
    $("empty-text").textContent = entries.length === 0 ? "请尝试重新加载页面。" : noFavorites ? "点图卡右上角的星标，下次可以在这里找到。收藏仅保存在当前浏览器。" : "试试「火山图」「density」或重置筛选。";
    results.replaceChildren(...visible.map((entry,index) => makeCard(entry,index,{
      grouped, matches:present.get(familyOf(entry))?.length || 1
    })));
  }
  function imageWidget(entry,variant,alt) {
    const img = el("img");
    const placeholder = el("p","image-error","图未加载，请重试。");
    img.alt = alt;
    img.addEventListener("error",() => {img.hidden = true; placeholder.hidden = false;});
    img.addEventListener("load",() => {img.hidden = false; placeholder.hidden = true;});
    placeholder.hidden = true;
    img.src = pathFor(entry,variant,"plots","svg");
    return {img,placeholder};
  }
  function setFavoriteLabel(node, entry) {
    const saved = favorites.has(entry.id);
    node.textContent = icon(saved);
    node.setAttribute("aria-pressed",String(saved));
    node.setAttribute("aria-label",(saved ? "取消收藏 " : "收藏 ") + entry.title);
    node.title = saved ? "取消收藏" : "收藏";
  }
  function makeCard(entry,index,group) {
    const card = el("article","plot-card");
    card.dataset.family = familyOf(entry);
    const link = el("a","card-link");
    link.href = "#plot/" + encodeURIComponent(entry.id);
    link.dataset.plot = entry.id;
    link.setAttribute("aria-label","打开 " + entry.title + " · " + entry.en);
    link.addEventListener("click",() => {
      state.returnFocus = link;
      if (location.hash === link.hash) openPlot(entry);
    });
    const thumb = el("div","plot-thumb");
    const preview = imageWidget(entry,0,"");
    preview.img.loading = index < 3 ? "eager" : "lazy";
    preview.img.decoding = "async";
    thumb.append(el("span","card-category",entry.category),preview.img,preview.placeholder);
    const copy = el("div","card-copy");
    const english = el("p","en-name",entry.en);
    const nWays = families.get(familyOf(entry))?.length || 0;
    if (nWays > 1) {
      const label = group.grouped && group.matches !== nWays ? "组内 " + group.matches + " / " + nWays + " 个匹配" : nWays + " 个同组示例";
      const badge = el("span","family-count",label);
      badge.title = familyLabel(familyOf(entry));
      english.append(badge);
    }
    copy.append(el("h3","",entry.title),english,el("p","card-desc",entry.summary));
    const foot = el("div","card-end");
    const source = entry.source || {};
    foot.append(el("span","",source.journal ? source.journal + " · " + source.panel : "R 模拟示例"),el("b","",group.grouped && group.matches > 1 ? "比较画法 →" : "看图例 →"));
    link.append(thumb,copy,foot);
    const save = button(icon(favorites.has(entry.id)),"favorite",() => {
      if (favorites.has(entry.id)) favorites.delete(entry.id);
      else favorites.add(entry.id);
      try {
        localStorage.setItem(favoriteKey,JSON.stringify([...favorites]));
        notify(favorites.has(entry.id) ? "已收藏到此浏览器" : "已取消收藏");
      } catch {notify("此浏览器禁止持久保存，收藏仅本次有效");}
      if (state.favoritesOnly && !favorites.has(entry.id)) {
        paintGallery();
        const first = results.querySelector(".favorite");
        (first || $("reset")).focus();
      } else setFavoriteLabel(save,entry);
    });
    setFavoriteLabel(save,entry);
    card.append(link,save);
    return card;
  }
  function notify(message) {
    clearTimeout(toastTimer);
    const toast = $("toast");
    (dialog.open ? dialog : document.body).append(toast);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => {toast.hidden = true;},2600);
  }
  async function copyText(content, success) {
    if (!content) return false;
    try {await navigator.clipboard.writeText(content);}
    catch {
      const temp = el("textarea","sr-only");
      const previous = document.activeElement;
      temp.value = content;
      temp.setAttribute("readonly","");
      (dialog.open ? dialog : document.body).append(temp);
      temp.select();
      let copied = false;
      try {copied = document.execCommand("copy");} catch {}
      temp.remove();
      previous?.focus?.({preventScroll:true});
      if (!copied) {
        notify("此浏览器不允许自动复制，请手动选择文本。");
        return false;
      }
    }
    notify(success); return true;
  }
  function paintSwatches(p, container) {
    const row = el("ul","swatches");
    row.setAttribute("aria-label","调色板色卡");
    for (const hex of p.colors) {
      const li = el("li","swatch");
      if (/^#[0-9a-f]{6}$/i.test(hex)) li.style.backgroundColor = hex;
      li.title = hex;
      li.setAttribute("aria-label",hex);
      row.append(li);
    }
    const hex = p.colors.join(" · ");
    container.append(row,el("div","hexvalues",hex));
  }
  function paletteList() {
    const seen = new Set();
    return data.palettes.filter((p) => {
      const signature = p.type + ":" + p.colors.join(",");
      if (seen.has(signature)) return false;
      seen.add(signature);
      return state.paletteFilter === "all" || state.paletteFilter === p.type;
    });
  }
  function paintPalettes() {
    const items = paletteList().map((p) => {
      const item = el("article","palette-card");
      item.append(el("h3","",p.name),el("p","type-label",names[p.type] || p.type));
      paintSwatches(p,item);
      item.append(el("p","",p.usage));
      const actions = el("div","palette-actions");
      actions.append(button("复制 HEX","text-action",() => copyText(p.colors.join(", "),"已复制色值")));
      if (p.url) actions.append(external("选色依据 ↗",p.url,"text-action"));
      item.append(actions); return item;
    });
    $("palette-list").replaceChildren(...items);
  }
  function paintPaletteFilters() {
    $("palette-filters").replaceChildren(...[["all","全部色板"],...typeOrder.map((id) => [id,names[id]])].map(([id,label]) => {
      const b = button(label,"filter",() => {
        state.paletteFilter = id;
        for (const item of $("palette-filters").children) item.setAttribute("aria-pressed",String(b === item));
        paintPalettes();
      });
      b.setAttribute("aria-pressed",String(state.paletteFilter === id));
      return b;
    }));
  }
  function openPlot(entry) {
    if (dialog.open && state.selected === entry) return;
    state.selected = entry;
    state.variant = 0;
    $("detail-title").textContent = entry.title;
    $("detail-en").textContent = entry.en;
    $("detail-kicker").textContent = "FIGURE NOTE / " + entry.category;
    const alreadyOpen = dialog.open;
    drawDetail(entry);
    if (!alreadyOpen) dialog.showModal();
    else $("close-detail").focus({preventScroll:true});
    dialog.scrollTop = 0;
    document.body.classList.add("modal-open");
  }
  function note(parent, title, content, className) {
    if (!content) return;
    const p = el("p",className);
    p.append(el("strong","",title + "："),document.createTextNode(content));
    parent.append(p);
  }
  function variantPalettes(entry) {
    return (entry.paletteIds || []).slice(0,2).map((id) => palettes.get(id));
  }
  function drawDetail(entry) {
    const main = el("div","detail-main");
    const artColumn = el("div");
    const plot = el("figure","plot-large");
    const media = el("div","media");
    const preview = imageWidget(entry,0,entry.title + " · 模拟数据 R 绘图示例");
    media.append(preview.img,preview.placeholder);
    plot.append(media,el("figcaption","","模拟数据 · R 独立复现。此图不是论文原图。"));
    const actions = el("div","plot-tools");
    const svgLink = download("下载可编辑 SVG",pathFor(entry,0,"plots","svg"),entry.id + ".svg");
    const copyLink = button("复制图例链接","button secondary",() => copyText(location.href,"已复制图例链接"));
    actions.append(svgLink,copyLink);
    artColumn.append(plot,actions);
    const relatives = relatedExamples(entry);
    if (relatives) {
      actions.append(button("比较同组画法","button secondary",() => {
        relatives.scrollIntoView({block:"start"});
        relatives.focus({preventScroll:true});
      }));
    }
    const side = el("div","plot-notes");
    const variants = variantPalettes(entry);
    const variantPanel = el("section","variant-panel");
    const variantsRow = el("div","variant-buttons");
    const colors = el("div");
    if (variants.some(Boolean)) {
      variantPanel.append(el("h3","","配色预览"));
      if (variants.length > 1 && variants.every(Boolean)) {
        variants.forEach((p,i) => {
          const b = button(i ? "备选配色" : "默认配色","variant-button",() => {
            if (state.variant === i) return;
            state.variant = i;
            for (const other of variantsRow.children) other.setAttribute("aria-pressed",String(other === b));
            setVariant(i);
          });
          b.setAttribute("aria-pressed",String(i === 0));
          b.title = p.name;
          variantsRow.append(b);
        });
        variantPanel.append(variantsRow);
      }
      variantPanel.append(colors);
      side.append(variantPanel);
    }
    const desc = el("section","description");
    desc.append(el("h3","","怎么用这张图"));
    note(desc,"适用",entry.summary);
    note(desc,"做法",entry.recipe);
    note(desc,"样式",entry.design);
    note(desc,"注意",entry.caution,"caution");
    side.append(desc);
    const paper = entry.source || {};
    if (paper.url) {
      const source = el("section","source-panel");
      source.append(el("h3","",paper.kind === "method" ? "绘图方法参考" : paper.kind === "analogous" ? "同图型论文参考" : "论文图例"));
      if (paper.kind === "method") source.append(el("p","","此处链接到方法或工具的原始文档，不是论文面板。"));
      if (paper.kind === "analogous") source.append(el("p","","原文用于对照同类图型，不是当前示例的同一版式。"));
      const title = el("p","source-name");
      title.append(external((paper.title || paper.journal || "原文") + " ↗",paper.url));
      source.append(title,el("p","source-meta",[paper.journal,paper.year,paper.panel].filter(Boolean).join(" · ")));
      side.append(source);
    }
    main.append(artColumn,side);
    const codePanel = el("section","code-panel");
    const bar = el("div","code-head");
    const heading = el("div");
    heading.append(el("strong","","可复现 R 代码"),el("small","","固定随机种子 · 无需真实样本数据"));
    const codeButtons = el("div");
    const sourceDownload = download("下载 R 脚本",pathFor(entry,0,"r","R"),entry.id + ".R");
    const code = el("code");
    const codeCopy = button("复制代码","button secondary",() => copyText(code.textContent,"已复制 R 代码"));
    codeButtons.append(sourceDownload,codeCopy);
    const pre = el("pre"); pre.tabIndex = 0; pre.setAttribute("aria-label","R 源代码"); pre.append(code);
    bar.append(heading,codeButtons);
    codePanel.append(bar,pre);
    $("detail-content").replaceChildren(...[main,relatives,codePanel].filter(Boolean));
    setVariant(0);

    function setVariant(i) {
      if (variants[i]) {
        const p = variants[i];
        colors.replaceChildren();
        paintSwatches(p,colors);
        colors.append(el("p","variant-usage",p.name + " · " + (p.usage || "")));
        colors.append(button("复制 HEX","text-action",() => copyText(p.colors.join(", "),"已复制色值")));
      }
      const svgPath = pathFor(entry,i,"plots","svg");
      if (preview.img.getAttribute("src") !== svgPath) preview.img.src = svgPath;
      svgLink.href = svgPath; svgLink.download = entry.id + (i ? "-alt" : "") + ".svg";
      syncCode(entry,i,code,codeCopy,sourceDownload);
    }
  }
  function relatedExamples(entry) {
    const members = families.get(familyOf(entry)) || [];
    if (members.length < 2) return null;
    const section = el("section","related-examples comparison-panel");
    section.tabIndex = -1;
    section.setAttribute("aria-labelledby","comparison-title");
    const heading = el("h3","","同组其他画法");
    heading.id = "comparison-title";
    const sameData = members.every((member) => member.compareDataset && member.compareDataset === members[0].compareDataset);
    section.append(heading,el("p","related-context",
      familyLabel(familyOf(entry)) + (sameData ? " · 同一组模拟数据，显示默认配色。"
        : " · 显示默认配色。不同示例的模拟数据和统计定义可能不同。")));
    const list = el("div","comparison-grid");
    for (const peer of members) {
      const chosen = peer.id === entry.id;
      const card = el(chosen ? "article" : "a","comparison-card");
      if (!chosen) card.href = "#plot/" + encodeURIComponent(peer.id);
      if (chosen) card.dataset.current = "true";
      const box = el("span","comparison-preview");
      const picture = imageWidget(peer,0,peer.title + " · 默认配色");
      picture.img.decoding = "async";
      box.append(picture.img,picture.placeholder);
      const title = el("span","comparison-name");
      title.append(el("strong","",peer.title),el("small","",chosen ? "当前示例" : peer.en));
      card.append(box,title);
      list.append(card);
    }
    section.append(list);
    return section;
  }
  async function syncCode(entry,variant,code,codeCopy,sourceDownload) {
    const request = ++state.codeRequest;
    if (state.codeBlob) URL.revokeObjectURL(state.codeBlob);
    state.codeBlob = null;
    codeCopy.disabled = true;
    sourceDownload.href = pathFor(entry,variant,"r","R");
    sourceDownload.download = entry.id + (variant ? "-alt" : "") + ".R";
    code.textContent = "正在读取 R 脚本…";
    try {
      const url = pathFor(entry,0,"r","R");
      if (!codeCache.has(url)) {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error("Script not available");
        const script = await resp.text();
        if (!script.trim() || /^\s*<!doctype html/i.test(script)) throw new Error("Not R");
        codeCache.set(url,script);
      }
      if (request !== state.codeRequest) return;
      let src = codeCache.get(url);
      if (variant) {
        const variantLine = /^(\s*variant\s*<-\s*)["']default["']/m;
        if (variantLine.test(src)) src = src.replace(variantLine,'$1"alt"');
        else {
          const alt = await fetch(pathFor(entry,1,"r","R"));
          if (!alt.ok) throw new Error("Alternate script not available");
          src = await alt.text();
        }
      }
      if (request !== state.codeRequest) return;
      code.textContent = src;
      codeCopy.disabled = false;
      if (variant) {
        state.codeBlob = URL.createObjectURL(new Blob([src],{type:"text/plain;charset=utf-8"}));
        sourceDownload.href = state.codeBlob;
      }
    } catch {
      if (request === state.codeRequest) code.textContent = "无法内联预览，请下载 R 脚本，或在 HTTP(S) 页面打开本站。";
    }
  }
  function restoreFocus() {
    const sameCard = state.selected && Array.from(results.querySelectorAll(".card-link")).find((a) => a.dataset.plot === state.selected.id);
    const fallback = state.returnFocus?.isConnected ? state.returnFocus : (sameCard || search);
    fallback.focus({preventScroll:true});
    state.returnFocus = null;
  }
  dialog.addEventListener("close",() => {
    document.body.classList.remove("modal-open");
    if (!navFromDialog && location.hash.startsWith("#plot/")) history.replaceState(null,"","#library");
    navFromDialog = false;
    const toast = $("toast");
    toast.hidden = true;
    document.body.append(toast);
    restoreFocus();
    state.selected = null;
    ++state.codeRequest;
    if (state.codeBlob) URL.revokeObjectURL(state.codeBlob);
    state.codeBlob = null;
    route();
  });
  $("close-detail").addEventListener("click",() => dialog.close());
  dialog.addEventListener("click",(ev) => {
    if (ev.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (ev.clientX < box.left || ev.clientX > box.right || ev.clientY < box.top || ev.clientY > box.bottom) dialog.close();
  });
  $("search-form").addEventListener("submit",(e) => {e.preventDefault(); $("library").scrollIntoView({block:"start"});});
  search.addEventListener("input",() => {persistView(); paintGallery();});
  for (const mode of ["grouped","expanded"]) {
    $("view-" + mode).addEventListener("click",() => {
      if (state.viewMode === mode) return;
      state.viewMode = mode; persistView(); paintGallery();
    });
  }
  domainSelect.addEventListener("change",() => {
    state.domain = domainSelect.value;
    persistView(); paintGallery();
  });
  $("quick-cumulative").addEventListener("click",() => {
    const clear = normalize(search.value) === "累计曲线";
    if (clear) {search.value = ""; persistView(); paintGallery(); return;}
    search.value = "累计曲线";
    state.category = "全部"; state.domain = "all"; state.family = "all"; state.favoritesOnly = false;
    familySelect.value = state.family; domainSelect.value = state.domain;
    updateFamilyLabel(); persistView(); paintFilters(); paintGallery();
  });
  familySelect.addEventListener("change",() => {state.family = familySelect.value; updateFamilyLabel(); persistView(); paintGallery();});
  $("clear-search").addEventListener("click",() => {search.value = ""; persistView(); paintGallery(); search.focus();});
  $("reset").addEventListener("click",() => {reset(); search.focus();});
  $("nav-favorites").addEventListener("click",() => {
    state.favoritesOnly = activeView === "skill" || !state.favoritesOnly;
    paintGallery();
    if (activeView === "skill") {location.hash = "#library"; return;}
    route();
    $("library").scrollIntoView({block:"start"});
  });
  for (const id of ["brand","nav-gallery","nav-palettes"]) $(id).addEventListener("click",() => {
    if (state.favoritesOnly) {state.favoritesOnly = false; paintGallery(); route();}
  });
  document.addEventListener("keydown",(ev) => {
    const focused = document.activeElement;
    const typing = focused?.matches?.("input,textarea,select,[contenteditable=true]");
    if (dialog.open || activeView === "skill" || ev.defaultPrevented || ev.isComposing) return;
    if ((ev.key === "/" && !typing) || ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k")) {
      ev.preventDefault();search.focus();search.select();
    }
  });
  document.querySelector(".skip").addEventListener("click",(ev) => {
    ev.preventDefault();
    $("main").focus();
  });
  window.addEventListener("hashchange",route);
  restoreView(); paintDomains(); paintFamilySelect(); paintFilters(); paintGallery(); paintPaletteFilters(); paintPalettes(); paintSkill(); route();
})();
