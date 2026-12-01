(() => {
  const state = {
    prompt: null,
    installed: false,
    offlineReady: false,
    offlineError: false,
    online: navigator.onLine,
    isIOS: /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    isAndroid: /Android/i.test(navigator.userAgent),
    isSafariMac: /Macintosh/i.test(navigator.userAgent) && /Safari/i.test(navigator.userAgent) && !/Chrome|Edg/i.test(navigator.userAgent),
    help: null,
    status: null,
    button: null,
  };

  const colors = {
    bg: "#140e0c",
    surface: "#241815",
    surface2: "#31221c",
    fg: "#f4ecdf",
    muted: "#b7a894",
    gold: "#c6a15a",
    goldDim: "#8c7340",
    line: "#3a2a24",
  };

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      navigator.standalone === true;
  }

  function make(tag, text) {
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    return element;
  }

  function updateStatus() {
    if (!state.status) return;
    state.status.style.cssText = `display:inline-flex;align-items:center;gap:6px;color:${colors.muted};font:12px/1.4 Outfit,system-ui,sans-serif;`;
    if (!state.online && state.offlineReady) {
      state.status.textContent = "⌁  Sem internet · conteúdo disponível";
    } else if (state.offlineReady) {
      state.status.textContent = "✓  Pronto para usar offline";
    } else if (state.offlineError) {
      state.status.textContent = "!  Não foi possível preparar o modo offline";
    } else {
      state.status.textContent = "◌  Preparando uso offline…";
    }
  }

  function closeHelp() {
    if (state.help) state.help.remove();
    state.help = null;
  }

  function openHelp() {
    closeHelp();
    const overlay = make("div");
    overlay.style.cssText = "position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;padding:12px;background:rgba(0,0,0,.72);font-family:Outfit,system-ui,sans-serif;";
    const panel = make("section");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-labelledby", "anjo-install-title");
    panel.style.cssText = `box-sizing:border-box;width:100%;max-width:440px;max-height:85vh;overflow:auto;padding:22px;border:1px solid ${colors.line};border-radius:24px;background:${colors.surface};color:${colors.fg};box-shadow:0 20px 70px rgba(0,0,0,.5);`;

    const top = make("div");
    top.style.cssText = "display:flex;align-items:flex-start;justify-content:space-between;gap:12px;";
    const heading = make("div");
    const eyebrow = make("p", "ANJO CONSOLADOR");
    eyebrow.style.cssText = `margin:0 0 5px;color:${colors.gold};font-size:11px;letter-spacing:.18em;`;
    const title = make("h2", "Instalar no aparelho");
    title.id = "anjo-install-title";
    title.style.cssText = "margin:0;font-family:Literata,Georgia,serif;font-size:24px;font-weight:400;";
    heading.append(eyebrow, title);
    const close = make("button", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Fechar instruções");
    close.style.cssText = `width:40px;height:40px;border:0;border-radius:50%;background:${colors.surface2};color:${colors.fg};font-size:26px;cursor:pointer;`;
    close.addEventListener("click", closeHelp);
    top.append(heading, close);
    panel.append(top);

    const instructions = make("div");
    instructions.style.cssText = `margin-top:18px;color:${colors.fg};font-size:14px;line-height:1.65;`;
    if (state.isIOS) {
      instructions.innerHTML = `
        <p>Para instalar no iPhone ou iPad, abra esta página no <strong>Safari</strong> e siga estes passos:</p>
        <div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0;padding:13px;border:1px solid ${colors.line};border-radius:16px;background:${colors.bg}">
          <span style="display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:${colors.surface2};color:${colors.gold};font-size:21px">↥</span>
          <span><strong>1. Compartilhar</strong><br>Toque no botão de compartilhar do Safari, na parte inferior ou superior da tela.</span>
        </div>
        <div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0;padding:13px;border:1px solid ${colors.line};border-radius:16px;background:${colors.bg}">
          <span style="display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:${colors.surface2};color:${colors.gold};font-size:24px">＋</span>
          <span><strong>2. Adicionar à Tela de Início</strong><br>Role as opções, escolha “Adicionar à Tela de Início” e confirme em “Adicionar”.</span>
        </div>`;
    } else if (state.isAndroid) {
      instructions.innerHTML = `
        <p>Se a instalação automática não aparecer, faça assim:</p>
        <ol style="padding-left:22px">
          <li style="margin:8px 0">Abra o menu do navegador (os três pontinhos).</li>
          <li style="margin:8px 0">Escolha “Instalar aplicativo” ou “Adicionar à tela inicial”.</li>
          <li style="margin:8px 0">Confirme. O Anjo Consolador ficará disponível junto dos seus aplicativos.</li>
        </ol>`;
    } else if (state.isSafariMac) {
      instructions.innerHTML = `
        <p>No Safari do Mac:</p>
        <ol style="padding-left:22px">
          <li style="margin:8px 0">Abra o menu “Arquivo”.</li>
          <li style="margin:8px 0">Escolha “Adicionar ao Dock”.</li>
          <li style="margin:8px 0">Confirme o nome e adicione o Anjo Consolador ao Dock.</li>
        </ol>`;
    } else {
      instructions.innerHTML = `
        <p>Para instalar no computador:</p>
        <ol style="padding-left:22px">
          <li style="margin:8px 0">Procure o ícone de instalação na barra de endereço do navegador.</li>
          <li style="margin:8px 0">Se não aparecer, abra o menu do Chrome ou Edge.</li>
          <li style="margin:8px 0">Escolha “Instalar Anjo Consolador” ou “Instalar aplicativo”.</li>
        </ol>`;
    }
    panel.append(instructions);

    const done = make("button", "Entendi");
    done.type = "button";
    done.style.cssText = `width:100%;height:48px;margin-top:18px;border:0;border-radius:999px;background:${colors.gold};color:${colors.bg};font:500 14px Outfit,system-ui,sans-serif;cursor:pointer;`;
    done.addEventListener("click", closeHelp);
    panel.append(done);
    overlay.append(panel);
    overlay.addEventListener("mousedown", (event) => {
      if (event.target === overlay) closeHelp();
    });
    state.help = overlay;
    document.body.append(overlay);
    close.focus();
  }

  async function install() {
    if (!state.prompt) {
      openHelp();
      return;
    }
    try {
      await state.prompt.prompt();
      const choice = await state.prompt.userChoice;
      if (choice.outcome === "accepted") {
        state.installed = true;
        if (state.button) state.button.remove();
        state.button = null;
      }
    } catch {
      openHelp();
    } finally {
      state.prompt = null;
    }
  }

  function mountControls() {
    const root = document.getElementById("root");
    const header = root && root.querySelector("header");
    const title = header && header.querySelector("h1");
    if (!header || !title || header.querySelector("#anjo-pwa-controls")) return;

    const controls = make("div");
    controls.id = "anjo-pwa-controls";
    controls.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:12px;";

    if (!state.installed) {
      const button = make("button", "⇩  Instalar aplicativo");
      button.type = "button";
      button.style.cssText = `display:inline-flex;min-height:40px;align-items:center;justify-content:center;gap:8px;padding:0 15px;border:1px solid ${colors.goldDim};border-radius:999px;background:${colors.surface};color:${colors.gold};font:500 13px Outfit,system-ui,sans-serif;cursor:pointer;`;
      button.setAttribute("aria-label", "Instalar Anjo Consolador neste aparelho");
      button.addEventListener("click", install);
      controls.append(button);
      state.button = button;
    }

    const status = make("span");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    controls.append(status);
    state.status = status;
    updateStatus();
    title.insertAdjacentElement("afterend", controls);
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.prompt = event;
  });
  window.addEventListener("appinstalled", () => {
    state.installed = true;
    if (state.button) state.button.remove();
    state.button = null;
    closeHelp();
  });
  window.addEventListener("online", () => {
    state.online = true;
    updateStatus();
  });
  window.addEventListener("offline", () => {
    state.online = false;
    updateStatus();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeHelp();
  });

  if (isStandalone()) state.installed = true;

  if ("serviceWorker" in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloadedForUpdate = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !reloadedForUpdate) {
        reloadedForUpdate = true;
        window.location.reload();
      }
    });
    navigator.serviceWorker.register("./sw.js")
      .then(() => navigator.serviceWorker.ready)
      .then(() => {
        state.offlineReady = true;
        state.offlineError = false;
        updateStatus();
      })
      .catch(() => {
        state.offlineError = true;
        updateStatus();
      });
  } else {
    state.offlineError = true;
    updateStatus();
  }

  const root = document.getElementById("root");
  if (root) {
    const observer = new MutationObserver(mountControls);
    observer.observe(root, { childList: true, subtree: true });
    mountControls();
  }
})();
