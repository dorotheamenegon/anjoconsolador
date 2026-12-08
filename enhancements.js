(() => {
  "use strict";

  const ROOT = document.getElementById("root");
  const PREFS_KEY = "anjo-consolador-v1";
  const colors = {
    bg: "#140e0c", surface: "#241815", surface2: "#31221c",
    fg: "#f4ecdf", muted: "#b7a894", gold: "#c6a15a", line: "#3a2a24",
  };

  const books = [
    ["mes", "Mês das Almas"], ["anjo", "Almas"], ["tercos", "Terços"],
    ["coroas", "Coroas"], ["almas", "Ofício das Almas"],
    ["oficio", "Ofício da Imaculada"], ["josefino", "Ofício Josefino"],
    ["jose", "São José"], ["via", "Vias-Sacras"], ["santos", "Santos"],
    ["espirito", "Espírito Santo"], ["senhora", "Nossa Senhora"], ["indul", "Indulgências"],
  ];


  const ANJO_BIBLIO = "E. da S. V. (Redentorista), comp., O Anjo Consolador: piedosos exerc\u00edcios, leituras e ora\u00e7\u00f5es dedicadas \u00e0 venera\u00e7\u00e3o das almas do Purgat\u00f3rio. Petr\u00f3polis: Editora Vozes, edi\u00e7\u00e3o com imprimaturs de 1939\u20131940. Pagina\u00e7\u00e3o impressa da obra.";
  const anjoRef = (pages, note = "") => `${ANJO_BIBLIO} ${pages}.${note ? ` ${note}` : ""}`;
  const exactSources = {
    "faber-confraria-precioso-sangue": "Pe. Frederico William Faber, Tudo por Jesus — Caminhos fáceis do amor divino, tradução portuguesa, pp. 9–11.",
    "faber-agonia-moribundos": "Pe. Frederico William Faber, Tudo por Jesus — Caminhos fáceis do amor divino, tradução portuguesa, pp. 24–25.",

    "oracao-manha-oferecimento": anjoRef("pp. 7–9"),
    "oracao-sao-jose-manha": anjoRef("p. 10"),
    "oracao-anjo-guarda-manha": anjoRef("p. 10"),
    "oracao-noite-diaria": anjoRef("pp. 11–12"),
    "exame-consciencia-noite": anjoRef("p. 12"),
    "oracao-almas-noite": anjoRef("p. 12"),
    "aceitacao-morte": anjoRef("p. 13"),
    "missa-defuntos": anjoRef("pp. 14–34", "No aplicativo, foram mantidas as partes destinadas aos fiéis e omitidas as fórmulas próprias do sacerdote."),

    "comunhao": anjoRef("p. 47"),
    "oracao-jesus-crucificado-diaria": anjoRef("p. 49"),
    "alma-de-cristo": anjoRef("pp. 49–50"),

    "terc-rosario-gozosos": anjoRef("pp. 53–59"),
    "terc-rosario-dolorosos": anjoRef("pp. 53–59"),
    "terc-rosario-gloriosos": anjoRef("pp. 53–59"),
    "terc-rosario-luminosos": "Acréscimo posterior: os mistérios luminosos não constam na edição de O Anjo Consolador consultada, cujo imprimatur é de 1939–1940.",
    "terc-ladainha-ns": anjoRef("pp. 58–59"),

    "visita-santissimo-sacramento": anjoRef("pp. 62–65"),
    "oracao-santissima-virgem-visita": anjoRef("pp. 66–67"),
    "oracao-sao-jose-protetor-visita": anjoRef("p. 68"),
    "via-sacra-tradicional-14-estacoes": anjoRef("pp. 70–87"),

    "mes-matinas": anjoRef("pp. 211–212"),
    "mes-prima": anjoRef("pp. 212–213"),
    "mes-terca": anjoRef("pp. 214–215"),
    "mes-sexta": anjoRef("pp. 215–216"),
    "mes-noa": anjoRef("pp. 216–217"),
    "mes-vesperas": anjoRef("pp. 217–218"),
    "mes-completas": anjoRef("pp. 219–220"),
    "mes-oferecimento": anjoRef("p. 220"),
    "oferecimento-oficio": anjoRef("p. 220"),
    "responsorio": anjoRef("p. 221"),

    "mes-semana-domingo": anjoRef("pp. 222–224"),
    "mes-semana-segunda": anjoRef("pp. 222–224"),
    "mes-semana-terca": anjoRef("pp. 222–224"),
    "mes-semana-quarta": anjoRef("pp. 222–224"),
    "mes-semana-quinta": anjoRef("pp. 222–224"),
    "mes-semana-sexta": anjoRef("pp. 222–224"),
    "mes-semana-sabado": anjoRef("pp. 222–224"),
    "de-profundis": anjoRef("p. 225"),
    "coroa": anjoRef("pp. 226–227"),
    "mes-coroa-defuntos": anjoRef("pp. 226–227"),
    "ladainha": anjoRef("pp. 228–230"),
    "perpetuo-socorro": anjoRef("pp. 231–233"),
    "todas": anjoRef("p. 234"),
    "oracao-todas-almas": anjoRef("p. 234"),
    "mes-oracao-todas-almas": anjoRef("p. 234"),
    "pais": anjoRef("p. 234"),
    "oracao-pais-falecidos": anjoRef("p. 234"),
    "filho": anjoRef("p. 235"),
    "oracao-filho-falecido": anjoRef("p. 235"),
    "recem-falecido": anjoRef("p. 235"),
    "oracao-falecido-recente": anjoRef("p. 235"),
    "suplicas": anjoRef("pp. 236–237"),
    "mes-suplicas-almas": anjoRef("pp. 236–237"),
    "miguel": anjoRef("p. 238"),
    "oracao-sao-miguel-almas": anjoRef("p. 238"),
    "salve-mortos": anjoRef("p. 238"),
    "esquecidas": anjoRef("p. 239"),
    "cristo-redentor": anjoRef("p. 240"),
    "oracao-cristo-redentor-almas": anjoRef("p. 240"),

    "pai-nosso": anjoRef("pp. 254–255"),
    "pn-painosso": `${anjoRef("pp. 254–255")} Texto também presente no folheto O Pai-Nosso das Almas do Purgatório, pp. 1–2.`,
    "ave-maria": anjoRef("pp. 256–257"),
    "jaculatorias": anjoRef("pp. 259–261"),
    "tesouros": anjoRef("p. 262"),
    "mes-preparacao-boa-morte": anjoRef("pp. 262–263"),
    "fl-minha-morte": anjoRef("pp. 264–266"),
    "fl-ladainha-boa-morte": anjoRef("pp. 267–268"),
    "kp-perdao": anjoRef("pp. 271–272"),
    "fl-agonia": anjoRef("pp. 269–270"),
    "fl-partida": anjoRef("pp. 270–272"),
    "fl-depois-expirar": anjoRef("pp. 272–273"),
    "br-quinze": "Folheto digital ‘As quinze orações reveladas por Nosso Senhor à Santa Brígida’, reprodução fornecida pelo usuário, páginas internas 2–23. O folheto afirma que o texto provém de livro impresso em Tolosa em 1740, publicado pelo Pe. Adriano Parvilliers, SJ, e atribui aprovação a Pio IX em 31/05/1862; o documento de aprovação não acompanha a reprodução. A sequência principal já estava cadastrada no aplicativo; foram ajustadas as respostas finais conforme esta variante textual.",
    "br-promessas": "Mesmo folheto digital ‘As quinze orações reveladas por Nosso Senhor à Santa Brígida’, páginas internas 3–5. As promessas e a menção a 100 dias de indulgência são registradas como alegações históricas da reprodução, não como garantias doutrinais ou concessões vigentes.",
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

  let lastActiveTab = "";

  // Mantém as seções como abas individuais, em uma única faixa horizontal.
  // Remove também a navegação por grupos da versão anterior, caso tenha ficado no DOM.
  function restoreIndividualTabs() {
    const oldGroupNav = ROOT.querySelector("#anjo-theme-nav");
    if (oldGroupNav) oldGroupNav.remove();

    const header = ROOT.querySelector("header:not(.sticky)");
    const row = header && header.querySelector(".overflow-x-auto");
    if (!row) return;

    row.setAttribute("aria-label", "Seções do devocionário");
    for (const button of row.querySelectorAll("button")) {
      button.hidden = false;
      button.style.removeProperty("display");
      button.removeAttribute("aria-hidden");
    }

    const active = row.querySelector("button[data-livro='1']");
    const activeLabel = active ? active.textContent.trim() : "";
    if (active && activeLabel && activeLabel !== lastActiveTab) {
      lastActiveTab = activeLabel;
      const left = active.offsetLeft - row.offsetLeft - (row.clientWidth - active.offsetWidth) / 2;
      row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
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
          book: books.some(([id]) => id === incoming.book) ? incoming.book : "mes",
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


  const weekdayNames = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const weeklyPrayerIds = ["mes-semana-domingo", "mes-semana-segunda", "mes-semana-terca", "mes-semana-quarta", "mes-semana-quinta", "mes-semana-sexta", "mes-semana-sabado"];
  const weeklyPrayerTitles = ["Domingo — pelo sangue derramado no Horto", "Segunda-feira — pela flagelação", "Terça-feira — pela coroação de espinhos", "Quarta-feira — pelo caminho da Cruz", "Quinta-feira — pela instituição da Eucaristia", "Sexta-feira — pela Paixão e pelas santas Chagas", "Sábado — pelo lado de Cristo e por Maria"];
  const rosaryByWeekday = [
    ["terc-rosario-gloriosos", "Terço dos mistérios gloriosos"],
    ["terc-rosario-gozosos", "Terço dos mistérios gozosos"],
    ["terc-rosario-dolorosos", "Terço dos mistérios dolorosos"],
    ["terc-rosario-gloriosos", "Terço dos mistérios gloriosos"],
    ["terc-rosario-luminosos", "Terço dos mistérios luminosos"],
    ["terc-rosario-dolorosos", "Terço dos mistérios dolorosos"],
    ["terc-rosario-gozosos", "Terço dos mistérios gozosos"],
  ];

  function clickPrayerById(id, preferredTab) {
    const buttons = [...ROOT.querySelectorAll("button")];
    const direct = buttons.find((b) => b.dataset.prayerId === id || b.getAttribute("data-id") === id);
    if (direct) { direct.click(); return true; }
    const title = id === "mes-profundis" ? "De profundis" : id === "mes-nov-d" ? "" : "";
    if (preferredTab) {
      const tab = buttons.find((b) => b.textContent.trim() === preferredTab);
      if (tab) tab.click();
    }
    const tryFind = () => {
      const target = [...ROOT.querySelectorAll("button")].find((b) => {
        const txt = b.textContent.trim().toLocaleLowerCase("pt-BR");
        return title && txt === title.toLocaleLowerCase("pt-BR");
      });
      if (target) target.click();
    };
    window.setTimeout(tryFind, 80);
    window.setTimeout(tryFind, 350);
    return false;
  }

  function showNovenaMessage(message) {
    if (!ROOT) return;
    let toast = ROOT.querySelector("#anjo-novena-feedback");
    if (!toast) {
      toast = el("p");
      toast.id = "anjo-novena-feedback";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.style.cssText = `position:fixed;left:16px;right:16px;bottom:86px;z-index:9999;max-width:560px;margin:0 auto;padding:12px 14px;border:1px solid ${colors.gold};border-radius:13px;background:${colors.surface};color:${colors.fg};font:13px/1.45 Outfit,system-ui,sans-serif;box-shadow:0 8px 28px #0008;`;
      ROOT.append(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toast._hideTimer);
    toast._hideTimer = window.setTimeout(() => { toast.hidden = true; }, 5000);
  }

  function makeHomeDashboard() {
    if (!ROOT) return;
    const homeSelected = [...ROOT.querySelectorAll("nav button")].some((b) => b.textContent.trim() === "Hoje" && (b.className.includes("text-gold") || b.getAttribute("aria-current") === "page"));
    if (!homeSelected) return;
    const main = ROOT.querySelector("div.mx-auto.min-h-dvh.max-w-lg");
    if (!main || main.querySelector("#anjo-daily-devotions")) return;
    const content = [...main.children].find((node) => node.classList && node.classList.contains("px-5") && node.classList.contains("pb-28"));
    if (!content) return;
    const now = new Date();
    const day = now.getDate();
    const weekday = now.getDay();
    const meditationDay = Math.min(day, 30);
    const meditationId = `mes-nov-d${String(meditationDay).padStart(2, "0")}`;
    const rosary = rosaryByWeekday[weekday];
    const weeklyId = weeklyPrayerIds[weekday];
    const panel = el("section");
    panel.id = "anjo-daily-devotions";
    panel.style.cssText = `margin:0 0 22px;padding:16px;border:1px solid ${colors.line};border-radius:18px;background:${colors.surface};color:${colors.fg};`;
    const heading = el("p", "ROTEIRO DE ORAÇÃO DE HOJE");
    heading.style.cssText = `margin:0 0 12px;color:${colors.gold};font:500 10px/1.4 Outfit,system-ui,sans-serif;letter-spacing:.16em;`;
    panel.append(heading);
    const cards = [
      { label: "MEDITAÇÃO DO MÊS DAS ALMAS", title: `Meditação do dia ${String(meditationDay).padStart(2, "0")}`, id: meditationId, tab: "Mês das Almas", note: "Meditação correspondente ao dia do mês." },
      { label: "TERÇO DO DIA", title: rosary[1], id: rosary[0], tab: "Terços", note: `Hoje é ${weekdayNames[weekday]}.` },
      { label: "ORAÇÃO DA SEMANA PELAS ALMAS", title: weeklyPrayerTitles[weekday], id: weeklyId, tab: "Mês das Almas", note: "Oração semanal tradicional pelas almas do Purgatório." },
    ];

    // Devoções complementares fixas solicitadas para o roteiro semanal.
    if (weekday === 2 || weekday === 5) {
      cards.push({
        label: "TERÇO COMPLEMENTAR",
        title: "Lágrimas de sangue",
        id: "ns-lagrimas",
        tab: "Terços",
        note: "Devoção às terças e sextas-feiras.",
      });
    }
    if (weekday === 3) {
      cards.push({
        label: "OFÍCIO DO DIA",
        title: "Ofício Josefino",
        targetTitle: "Matinas",
        id: "josefino-matinas",
        tab: "Ofício Josefino",
        note: "Comece o Ofício Josefino por Matinas; as demais horas ficam na mesma aba.",
      });
    }
    for (const item of cards) {
      const card = el("button");
      card.type = "button";
      card.style.cssText = `display:block;width:100%;margin:0 0 9px;padding:13px 14px;text-align:left;border:1px solid ${colors.line};border-radius:14px;background:${colors.bg};color:${colors.fg};cursor:pointer;`;
      const label = el("span", item.label);
      label.style.cssText = `display:block;margin-bottom:5px;color:${colors.gold};font:500 9px/1.4 Outfit,system-ui,sans-serif;letter-spacing:.12em;`;
      const title = el("span", item.title);
      title.style.cssText = "display:block;font:400 18px/1.3 Literata,Georgia,serif;";
      const note = el("span", item.note);
      note.style.cssText = `display:block;margin-top:4px;color:${colors.muted};font:12px/1.4 Outfit,system-ui,sans-serif;`;
      card.append(label, title, note);
      card.addEventListener("click", () => {
        const navButton = [...ROOT.querySelectorAll("button")].find((b) => b.textContent.trim() === item.tab);
        if (navButton) navButton.click();
        const find = () => {
          const targetTitle = item.targetTitle || item.title;
          const target = [...ROOT.querySelectorAll("button")].find((b) => b.textContent.trim() === targetTitle || b.textContent.trim().startsWith(targetTitle) || (item.id.startsWith("mes-nov-d") && b.textContent.trim().startsWith(`Dia ${String(meditationDay).padStart(2, "0")}`)));
          if (target) target.click();
          else {
            const idTarget = [...ROOT.querySelectorAll("button")].find((b) => (b.dataset.id || b.dataset.prayerId) === item.id);
            if (idTarget) idTarget.click();
          }
        };
        window.setTimeout(find, 100);
        window.setTimeout(find, 450);
      });
      panel.append(card);
    }

    // Acesso direto às novenas já existentes no acervo, sem duplicar seus textos.
    const novenaToggle = el("button");
    novenaToggle.type = "button";
    novenaToggle.setAttribute("aria-expanded", "false");
    novenaToggle.style.cssText = `display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin:5px 0 9px;padding:14px;border:1px solid ${colors.gold};border-radius:14px;background:${colors.surface2};color:${colors.fg};text-align:left;cursor:pointer;`;
    const novenaCopy = el("span");
    novenaCopy.style.cssText = "display:block;min-width:0;";
    const novenaLabel = el("span", "Novenas");
    novenaLabel.style.cssText = `display:block;color:${colors.gold};font:500 10px/1.4 Outfit,system-ui,sans-serif;letter-spacing:.13em;text-transform:uppercase;`;
    const novenaDescription = el("span", "Acesse uma novena e continue pelos dias seguintes.");
    novenaDescription.style.cssText = `display:block;margin-top:4px;color:${colors.muted};font:12px/1.4 Outfit,system-ui,sans-serif;`;
    const novenaChevron = el("span", "＋");
    novenaChevron.setAttribute("aria-hidden", "true");
    novenaChevron.style.cssText = `flex:none;color:${colors.gold};font:400 22px/1 Outfit,system-ui,sans-serif;`;
    novenaCopy.append(novenaLabel, novenaDescription);
    novenaToggle.append(novenaCopy, novenaChevron);

    const novenaList = el("div");
    novenaList.style.cssText = `display:none;gap:7px;margin:0 0 12px;padding:10px;border:1px solid ${colors.line};border-radius:14px;background:${colors.bg};`;
    const savedNovenaDay = Math.min(9, Math.max(1, Number(readPrefs().novenaDay) || 1));
    const novenaOrdinals = ["primeiro", "segundo", "terceiro", "quarto", "quinto", "sexto", "sétimo", "oitavo", "nono"];
    const savedNovenaTitle = `Novena — ${novenaOrdinals[savedNovenaDay - 1]} dia`;
    const novenaOptions = [
      { title: "Novena das Almas — Santo Afonso de Ligório", tab: "Almas", targetTitle: savedNovenaTitle, note: `Nove dias pelas almas do Purgatório. Continuar no dia ${savedNovenaDay}.` },
      { title: "Novena das Almas — Padre Victor Jouet", tab: "Almas", targetTitle: "Atos preparatórios e prelúdio", note: "Nove dias de oração pelas almas do Purgatório." },
      { title: "Novena em honra de São José", tab: "São José", targetTitle: "Novena em honra de São José — orientações", note: "Preparação de nove dias, com oração comum e meditações." },
      { title: "Novena breve a São José", tab: "São José", targetTitle: "Novena breve", note: "Uma forma breve de devoção a São José." },
      { title: "Novena das virtudes de São José", tab: "São José", targetTitle: "Novena das virtudes", note: "Meditação das virtudes do Patriarca." },
    ];
    novenaToggle.addEventListener("click", () => {
      const opening = novenaList.style.display === "none";
      novenaList.style.display = opening ? "grid" : "none";
      novenaToggle.setAttribute("aria-expanded", String(opening));
      novenaChevron.textContent = opening ? "−" : "＋";
    });
    for (const item of novenaOptions) {
      const option = el("button");
      option.type = "button";
      option.style.cssText = `display:block;width:100%;padding:11px 12px;border:1px solid ${colors.line};border-radius:11px;background:${colors.surface};color:${colors.fg};text-align:left;cursor:pointer;`;
      const optionTitle = el("span", item.title);
      optionTitle.style.cssText = "display:block;font:400 16px/1.35 Literata,Georgia,serif;";
      const optionNote = el("span", item.note);
      optionNote.style.cssText = `display:block;margin-top:3px;color:${colors.muted};font:11px/1.4 Outfit,system-ui,sans-serif;`;
      option.append(optionTitle, optionNote);
      option.dataset.novenaTarget = item.targetTitle;
      option.addEventListener("click", () => {
        const navRow = ROOT.querySelector("header .overflow-x-auto");
        const navButtons = [...(navRow || ROOT).querySelectorAll("button")];
        const normalize = (value) => (value || "").trim().toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const navButton = navButtons.find((b) => normalize(b.textContent) === normalize(item.tab));
        if (!navButton) {
          showNovenaMessage(`Não encontrei a seção “${item.tab}”. Abra a aba correspondente em Orações.`);
          return;
        }
        navButton.click();
        const startedAt = Date.now();
        const findPrayer = () => {
          const target = [...ROOT.querySelectorAll("button")].find((b) => {
            if (b === option || b === novenaToggle) return false;
            const label = b.textContent.trim();
            return label === item.targetTitle || label.startsWith(item.targetTitle);
          });
          if (target) {
            target.click();
            novenaList.style.display = "none";
            novenaToggle.setAttribute("aria-expanded", "false");
            novenaChevron.textContent = "＋";
            return;
          }
          if (Date.now() - startedAt < 3000) {
            window.setTimeout(findPrayer, 100);
          } else {
            showNovenaMessage(`Não encontrei “${item.targetTitle}” na seção ${item.tab}. Confira se a versão mais recente foi publicada e atualize a página.`);
          }
        };
        window.setTimeout(findPrayer, 80);
      });
      novenaList.append(option);
    }
    panel.append(novenaToggle, novenaList);

    const caption = el("p", "O roteiro muda automaticamente conforme o dia da semana e a data do mês.");
    caption.style.cssText = `margin:4px 0 0;color:${colors.muted};font:11px/1.45 Outfit,system-ui,sans-serif;`;
    panel.append(caption);
    content.prepend(panel);
  }

  function mountPrayerCrossLinks() {
    const article = ROOT && ROOT.querySelector("article[data-prayer-id]");
    if (!article) return;
    const refs = [
      { re: /de profundis/i, title: "De profundis", tab: "Mês das Almas" },
      { re: /durante a agonia — assistência ao moribundo/i, title: "Durante a agonia — assistência ao moribundo", tab: "Almas" },
      { re: /depois de expirar/i, title: "Depois de expirar", tab: "Almas" },
    ];
    for (const block of [...article.querySelectorAll("p,li")]) {
      if (block.dataset.anjoLinksDone) continue;
      const textValue = block.textContent || "";
      const ref = refs.find((x) => x.re.test(textValue));
      if (!ref) continue;
      block.dataset.anjoLinksDone = "1";
      const link = el("button", `Abrir ${ref.title} →`);
      link.type = "button";
      link.style.cssText = `display:inline-block;margin:7px 0 0 5px;padding:5px 10px;border:1px solid ${colors.gold};border-radius:999px;background:${colors.surface2};color:${colors.gold};font:500 11px Outfit,system-ui,sans-serif;cursor:pointer;`;
      link.addEventListener("click", () => {
        const navButton = [...ROOT.querySelectorAll("button")].find((b) => b.textContent.trim() === ref.tab);
        if (navButton) navButton.click();
        window.setTimeout(() => {
          const target = [...ROOT.querySelectorAll("button")].find((b) => b.textContent.trim().toLocaleLowerCase("pt-BR") === ref.title.toLocaleLowerCase("pt-BR"));
          if (target) target.click();
        }, 180);
      });
      block.append(link);
    }
  }

  function enhance() {
    if (!ROOT) return;
    restoreIndividualTabs();
    mountBackup();
    mountSourceNote();
    makeHomeDashboard();
    mountPrayerCrossLinks();
  }

  if (ROOT) {
    const observer = new MutationObserver(() => enhance());
    observer.observe(ROOT, { childList: true, subtree: true });
    enhance();
  }
})();
