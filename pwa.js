(() => {
  const state = {
    prompt: null,
    installed: false,
    offlineReady: false,
    offlineError: false,
    online: navigator.onLine,
    localFile: location.protocol === "file:",
    isIOS: /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1),
    isAndroid: /Android/i.test(navigator.userAgent),
    isSafariMac: /Macintosh/i.test(navigator.userAgent) && /Safari/i.test(navigator.userAgent) && !/Chrome|Edg|Brave/i.test(navigator.userAgent),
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
    if (state.localFile) {
      state.status.textContent = "Versão local · use o site para instalar e preparar o modo offline";
    } else if (!state.online && state.offlineReady) {
      state.status.textContent = "⌁  Sem internet · conteúdo disponível";
    } else if (!state.online) {
      state.status.textContent = "!  Conecte-se uma vez para preparar o uso offline";
    } else if (state.offlineReady) {
      state.status.textContent = "✓  Pronto para usar offline";
    } else if (state.offlineError) {
      state.status.textContent = "!  Não foi possível preparar o modo offline · recarregue com internet";
    } else {
      state.status.textContent = "◌  Baixando conteúdo para uso offline…";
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
    eyebrow.style.cssText = `margin:0 0 5px;color:${colors.gold};font-size:11px;letter-spacing:.14em;`;
    const title = make("h2", "Baixar e instalar no aparelho");
    title.id = "anjo-install-title";
    title.style.cssText = "margin:0;font-family:Literata,Georgia,serif;font-size:24px;font-weight:400;letter-spacing:-.012em;";
    heading.append(eyebrow, title);
    const close = make("button", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Fechar instruções");
    close.style.cssText = `width:40px;height:40px;border:0;border-radius:50%;background:${colors.surface2};color:${colors.fg};font-size:26px;cursor:pointer;`;
    close.addEventListener("click", closeHelp);
    top.append(heading, close);
    panel.append(top);

    const intro = make("p", "Depois de instalar, o Anjo Consolador fica na tela inicial e pode ser aberto sem internet, após a primeira preparação online.");
    intro.style.cssText = `margin:16px 0;color:${colors.muted};font-size:13px;line-height:1.5;`;
    panel.append(intro);

    const instructions = make("div");
    instructions.style.cssText = `color:${colors.fg};font-size:14px;line-height:1.55;`;
    if (state.isIOS) {
      instructions.innerHTML = `
        <p>Para instalar no iPhone ou iPad, abra esta página no <strong>Safari</strong>:</p>
        <div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0;padding:13px;border:1px solid ${colors.line};border-radius:16px;background:${colors.bg}">
          <span style="display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:${colors.surface2};color:${colors.gold};font-size:21px">↥</span>
          <span><strong>1. Compartilhar</strong><br>Toque no botão de compartilhar do Safari.</span>
        </div>
        <div style="display:flex;gap:12px;align-items:flex-start;margin:12px 0;padding:13px;border:1px solid ${colors.line};border-radius:16px;background:${colors.bg}">
          <span style="display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:12px;background:${colors.surface2};color:${colors.gold};font-size:24px">＋</span>
          <span><strong>2. Adicionar à Tela de Início</strong><br>Escolha “Adicionar à Tela de Início” e confirme em “Adicionar”.</span>
        </div>`;
    } else if (state.isAndroid) {
      instructions.innerHTML = `
        <p>Se a instalação automática não aparecer:</p>
        <ol style="padding-left:22px">
          <li style="margin:8px 0">Abra o menu do navegador (três pontinhos).</li>
          <li style="margin:8px 0">Escolha “Instalar aplicativo” ou “Adicionar à tela inicial”.</li>
          <li style="margin:8px 0">Confirme a instalação.</li>
        </ol>`;
    } else if (state.isSafariMac) {
      instructions.innerHTML = `
        <p>No Safari do Mac:</p>
        <ol style="padding-left:22px">
          <li style="margin:8px 0">Abra o menu “Arquivo”.</li>
          <li style="margin:8px 0">Escolha “Adicionar ao Dock”.</li>
          <li style="margin:8px 0">Confirme para adicionar o Anjo Consolador.</li>
        </ol>`;
    } else {
      instructions.innerHTML = `
        <p>Para instalar no computador:</p>
        <ol style="padding-left:22px">
          <li style="margin:8px 0">Procure o ícone de instalação na barra de endereço.</li>
          <li style="margin:8px 0">Se não aparecer, abra o menu do Chrome, Edge ou Brave.</li>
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
    const prompt = state.prompt;
    state.prompt = null;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") {
        state.installed = true;
        if (state.button) state.button.remove();
        state.button = null;
      }
    } catch {
      openHelp();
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

    if (!state.installed && !state.localFile) {
      const button = make("button", "↓  Baixar aplicativo");
      button.type = "button";
      button.style.cssText = `display:inline-flex;min-height:42px;align-items:center;justify-content:center;gap:8px;padding:0 17px;border:1px solid ${colors.goldDim};border-radius:999px;background:${colors.surface};color:${colors.gold};font:500 13px Outfit,system-ui,sans-serif;cursor:pointer;`;
      button.setAttribute("aria-label", "Baixar e instalar o Anjo Consolador neste aparelho");
      button.title = "Instale o aplicativo para tê-lo na tela inicial e abrir sem internet";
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
    if (!state.offlineReady) prepareOffline().catch(() => {
      state.offlineError = true;
      updateStatus();
    });
  });
  window.addEventListener("offline", () => {
    state.online = false;
    updateStatus();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeHelp();
  });

  if (isStandalone()) state.installed = true;

  function askWorkerForOfflineStatus(worker) {
    return new Promise((resolve, reject) => {
      if (!worker || typeof MessageChannel === "undefined") {
        reject(new Error("Não foi possível confirmar o cache offline."));
        return;
      }
      const channel = new MessageChannel();
      const timeout = window.setTimeout(() => {
        channel.port1.close();
        reject(new Error("Tempo esgotado ao confirmar o cache offline."));
      }, 6000);
      channel.port1.onmessage = (event) => {
        window.clearTimeout(timeout);
        channel.port1.close();
        if (event.data && event.data.ready === true) resolve(event.data);
        else reject(new Error("O cache offline ainda não está pronto."));
      };
      worker.postMessage({ type: "ANJO_CHECK_OFFLINE_CACHE" }, [channel.port2]);
    });
  }

  async function prepareOffline() {
    if (state.localFile) return;
    if (!("serviceWorker" in navigator)) {
      throw new Error("Este navegador não oferece suporte ao modo offline." );
    }

    let hadController = Boolean(navigator.serviceWorker.controller);
    let reloadedForUpdate = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !reloadedForUpdate) {
        reloadedForUpdate = true;
        window.location.reload();
      }
      hadController = true;
    });

    const existingRegistration = await navigator.serviceWorker.getRegistration();
    const registration = existingRegistration || await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
    if (existingRegistration && state.online) registration.update().catch(() => {});
    const readyRegistration = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, reject) => window.setTimeout(() => reject(new Error("O Service Worker não ficou ativo a tempo.")), 15000)),
    ]);
    const worker = navigator.serviceWorker.controller || readyRegistration.active || registration.active;
    await askWorkerForOfflineStatus(worker);
    state.offlineReady = true;
    state.offlineError = false;
    updateStatus();
  }

  navigator.serviceWorker && navigator.serviceWorker.addEventListener("message", (event) => {
    if (event.data && event.data.type === "ANJO_OFFLINE_CACHE_READY") {
      state.offlineReady = true;
      state.offlineError = false;
      updateStatus();
    }
  });

  prepareOffline().catch(() => {
    state.offlineError = true;
    updateStatus();
  });

  const root = document.getElementById("root");
  if (root) {
    const observer = new MutationObserver(mountControls);
    observer.observe(root, { childList: true, subtree: true });
    mountControls();
  }
})();
