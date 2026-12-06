(() => {
  "use strict";

  const ROOT = document.getElementById("root");
  const PREFS_KEY = "anjo-consolador-v1";
  const GROUP_KEY = "anjo-consolador-theme-group-v1";
  const colors = {
    bg: "#140e0c", surface: "#241815", surface2: "#31221c",
    fg: "#f4ecdf", muted: "#b7a894", gold: "#c6a15a", line: "#3a2a24",
  };

  const books = [
    ["mes", "Mês das Almas"], ["anjo", "Almas"], ["tercos", "Terços e rosários"],
    ["coroas", "Coroas e coroinhas"], ["almas", "Ofício das Almas"],
    ["oficio", "Ofício da Imaculada"], ["josefino", "Ofício Josefino"],
    ["jose", "São José"], ["via", "Vias-Sacras"], ["santos", "Santos"],
    ["espirito", "Espírito Santo"], ["senhora", "Nossa Senhora"], ["indul", "Indulgências"],
  ];
  const groups = [
    { id: "almas", title: "Almas do Purgatório", books: ["mes", "anjo", "almas", "tercos", "coroas", "via"] },
    { id: "jesus", title: "Jesus e Santíssimo", books: ["tercos", "anjo", "via", "coroas"] },
    { id: "maria", title: "Nossa Senhora", books: ["senhora", "oficio", "tercos", "coroas"] },
    { id: "santos", title: "São José e Santos", books: ["jose", "josefino", "santos"] },
    { id: "igreja", title: "Igreja e Indulgências", books: ["indul", "espirito"] },
  ];

  const exactSources = {
    "faber-confraria-precioso-sangue": "Pe. Frederico William Faber, Tudo por Jesus — Caminhos fáceis do amor divino, tradução portuguesa, pp. 9–11.",
    "faber-agonia-moribundos": "Pe. Frederico William Faber, Tudo por Jesus — Caminhos fáceis do amor divino, tradução portuguesa, pp. 24–25.",
  };

  function sourceFor(id, book) {
    if (exactSources[id]) return exactSources[id];
    if (book === "mes") return "Mons. Dr. José Basílio Pereira, Mês das Almas do Purgatório, 10.ª edição, 1943. A página específica não foi vinculada a esta oração.";
    if (book === "indul") return "Manual de Indulgências, edição de 1986, conforme referência registrada no aplicativo. As concessões históricas devem ser distinguidas da disciplina vigente.";
    if (id && (id.startsWith("ms-") || id === "manuscrito-intro")) return "O Manuscrito do Purgatório. A edição e a página específica não estão vinculadas no cadastro desta oração.";
    if (id && id.startsWith("pn-")) return "Folheto O Pai-Nosso das Almas do Purgatório, pp. 1–2.";
    return "";
  }

  function el(tag, text) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    return node;
  }

  function currentBook(row) {
    if (!row) return "mes";
    const active = row.querySelector("button[data-livro='1']");
    if (active) {
      const found = books.find(([, label]) => label === active.textContent.trim());
      if (found) return found[0];
    }
    const activeByStyle = [...row.querySelectorAll("button")].find((b) => b.className.includes("bg-gold"));
    if (activeByStyle) {
      const found = books.find(([, label]) => label === activeByStyle.textContent.trim());
      if (found) return found[0];
    }
    return "mes";
  }

  function buildThemeNav(row) {
    const parent = row && row.parentElement;
    if (!parent) return;
    let nav = document.getElementById("anjo-theme-nav");
    if (!nav) {
      nav = el("section");
      nav.id = "anjo-theme-nav";
      nav.style.cssText = "margin:14px 0 8px;padding:0 20px;";
      const label = el("p", "Explorar por tema");
      label.style.cssText = `margin:0 0 8px;color:${colors.muted};font:500 10px/1.3 Outfit,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;`;
      const buttons = el("div");
      buttons.id = "anjo-theme-buttons";
      buttons.style.cssText = "display:flex;flex-wrap:wrap;gap:7px;";
      for (const group of groups) {
        const button = el("button", group.title);
        button.type = "button";
        button.dataset.anjoGroup = group.id;
        button.style.cssText = `min-height:34px;padding:0 11px;border:1px solid ${colors.line};border-radius:999px;background:${colors.surface};color:${colors.muted};font:500 11px/1.2 Outfit,system-ui,sans-serif;cursor:pointer;`;
        button.addEventListener("click", () => {
          let chosen = group.id;
          try { localStorage.setItem(GROUP_KEY, chosen); } catch {}
          const activeBook = currentBook(row);
          if (!group.books.includes(activeBook)) {
            const first = group.books[0];
            const targetLabel = books.find(([id]) => id === first)?.[1];
            const target = [...row.querySelectorAll("button")].find((b) => b.textContent.trim() === targetLabel);
            if (target) target.click();
          }
          syncThemeNav(row);
        });
        buttons.append(button);
      }
      nav.append(label, buttons);
      parent.parentElement.insertBefore(nav, parent);
      row.addEventListener("click", () => window.setTimeout(() => syncThemeNav(row), 0));
    }
    syncThemeNav(row);
  }

  function syncThemeNav(row) {
    const nav = document.getElementById("anjo-theme-nav");
    if (!nav || !row) return;
    const activeBook = currentBook(row);
    let selected = "";
    try { selected = localStorage.getItem(GROUP_KEY) || ""; } catch {}
    let group = groups.find((g) => g.id === selected && g.books.includes(activeBook));
    if (!group) group = groups.find((g) => g.books.includes(activeBook)) || groups[0];
    try { localStorage.setItem(GROUP_KEY, group.id); } catch {}

    const buttons = [...row.querySelectorAll("button")];
    for (const button of buttons) {
      const item = books.find(([, label]) => label === button.textContent.trim());
      if (!item) continue;
      button.style.display = group.books.includes(item[0]) ? "" : "none";
    }
    for (const button of nav.querySelectorAll("button[data-anjo-group]")) {
      const active = button.dataset.anjoGroup === group.id;
      button.setAttribute("aria-pressed", String(active));
      button.style.background = active ? colors.gold : colors.surface;
      button.style.color = active ? colors.bg : colors.muted;
      button.style.borderColor = active ? colors.gold : colors.line;
    }
  }

  function readPrefs() {
    try { return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}"); }
    catch { return {}; }
  }

  function makeBackupPanel(container) {
    if (!container || container.querySelector("#anjo-backup-panel")) return;
    const panel = el("section");
    panel.id = "anjo-backup-panel";
    panel.style.cssText = `margin:22px 0 12px;padding:16px;border:1px solid ${colors.line};border-radius:18px;background:${colors.surface};color:${colors.fg};`;
    const title = el("h2", "Cópia de segurança");
    title.style.cssText = "margin:0 0 6px;font:400 20px/1.25 Literata,Georgia,serif;";
    const note = el("p", "Exporte ou restaure seus favoritos, preferências de leitura e ponto em que parou. Guarde o arquivo JSON em um local seguro.");
    note.style.cssText = `margin:0 0 12px;color:${colors.muted};font:13px/1.5 Outfit,system-ui,sans-serif;`;
    const actions = el("div");
    actions.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;";
    const buttonStyle = `min-height:42px;padding:0 14px;border:1px solid ${colors.gold};border-radius:999px;background:${colors.gold};color:${colors.bg};font:500 12px Outfit,system-ui,sans-serif;cursor:pointer;`;
    const secondaryStyle = `min-height:42px;padding:0 14px;border:1px solid ${colors.line};border-radius:999px;background:${colors.surface2};color:${colors.fg};font:500 12px Outfit,system-ui,sans-serif;cursor:pointer;`;
    const exportButton = el("button", "Exportar meus dados");
    exportButton.type = "button";
    exportButton.style.cssText = buttonStyle;
    exportButton.addEventListener("click", () => {
      const payload = {
        app: "Anjo Consolador",
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        prefs: readPrefs(),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = el("a");
      link.href = url;
      link.download = `anjo-consolador-backup-${new Date().toISOString().slice(0,10)}.json`;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      status.textContent = "Cópia de segurança exportada.";
    });
    const importButton = el("button", "Restaurar uma cópia");
    importButton.type = "button";
    importButton.style.cssText = secondaryStyle;
    const fileInput = el("input");
    fileInput.type = "file";
    fileInput.accept = ".json,application/json";
    fileInput.hidden = true;
    importButton.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        if (data.app && data.app !== "Anjo Consolador") throw new Error("Este arquivo não é uma cópia do Anjo Consolador.");
        const incoming = data.prefs && typeof data.prefs === "object" ? data.prefs : data;
        if (!incoming || typeof incoming !== "object") throw new Error("O arquivo não contém preferências válidas.");
        if (!window.confirm("A restauração substituirá os favoritos e as preferências atuais. Deseja continuar?")) return;
        const next = {
          favorites: Array.isArray(incoming.favorites) ? incoming.favorites.filter((id) => typeof id === "string" && id.length < 120) : [],
          font: ["sm", "md", "lg", "xl"].includes(incoming.font) ? incoming.font : "md",
          name: typeof incoming.name === "string" ? incoming.name.slice(0,120) : "",
          novenaDay: Number.isInteger(incoming.novenaDay) && incoming.novenaDay >= 1 && incoming.novenaDay <= 9 ? incoming.novenaDay : 1,
          lastPrayerId: typeof incoming.lastPrayerId === "string" ? incoming.lastPrayerId : null,
          lastPrayerStep: Number.isInteger(incoming.lastPrayerStep) && incoming.lastPrayerStep >= 0 ? incoming.lastPrayerStep : 0,
          readingMode: incoming.readingMode === "continuous" ? "continuous" : "traditional",
          book: typeof incoming.book === "string" ? incoming.book : "mes",
          parvoTempo: [0,1,2,3].includes(incoming.parvoTempo) ? incoming.parvoTempo : 0,
        };
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
        status.textContent = "Cópia restaurada. Reabrindo o aplicativo…";
        window.setTimeout(() => location.reload(), 250);
      } catch (error) {
        status.textContent = error && error.message ? error.message : "Não foi possível restaurar esta cópia.";
      } finally {
        fileInput.value = "";
      }
    });
    const status = el("p", "A cópia fica salva no seu aparelho; exporte-a periodicamente para não perdê-la.");
    status.setAttribute("role", "status");
    status.style.cssText = `margin:10px 0 0;color:${colors.muted};font:12px/1.45 Outfit,system-ui,sans-serif;`;
    actions.append(exportButton, importButton, fileInput);
    panel.append(title, note, actions, status);
    container.append(panel);
  }

  function mountBackup() {
    if (!ROOT) return;
    const selectedTab = [...ROOT.querySelectorAll("nav button")].find((b) => b.textContent.trim() === "Guardadas" && b.className.includes("text-gold"));
    if (!selectedTab) return;
    const main = ROOT.querySelector("div.mx-auto.min-h-dvh.max-w-lg");
    if (!main) return;
    const content = [...main.children].find((node) => node.classList && node.classList.contains("px-5") && node.classList.contains("pb-28"));
    makeBackupPanel(content);
  }

  function mountSourceNote() {
    if (!ROOT) return;
    const article = ROOT.querySelector("article[data-prayer-id]");
    if (!article) return;
    const id = article.dataset.prayerId || "";
    const book = article.dataset.prayerBook || "";
    const source = sourceFor(id, book);
    const old = article.querySelector("#anjo-source-note");
    if (!source) { if (old) old.remove(); return; }
    if (old && old.dataset.source === source) return;
    if (old) old.remove();
    const note = el("aside");
    note.id = "anjo-source-note";
    note.dataset.source = source;
    note.style.cssText = `margin:26px 0 18px;padding:14px 15px;border:1px solid ${colors.line};border-radius:16px;background:${colors.surface};`;
    const heading = el("p", "Fonte e referência");
    heading.style.cssText = `margin:0 0 5px;color:${colors.gold};font:500 10px/1.3 Outfit,system-ui,sans-serif;letter-spacing:.15em;text-transform:uppercase;`;
    const body = el("p", source);
    body.style.cssText = `margin:0;color:${colors.muted};font:12px/1.55 Outfit,system-ui,sans-serif;`;
    note.append(heading, body);
    article.append(note);
  }

  function enhance() {
    if (!ROOT) return;
    const header = ROOT.querySelector("header");
    const row = header && header.querySelector(".overflow-x-auto");
    if (row) buildThemeNav(row);
    mountBackup();
    mountSourceNote();
  }

  if (ROOT) {
    const observer = new MutationObserver(() => enhance());
    observer.observe(ROOT, { childList: true, subtree: true });
    enhance();
  }
})();
