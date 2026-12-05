const root = document.getElementById("root");
const errorBox = document.getElementById("anjo-boot-error");
const errorText = document.getElementById("anjo-boot-error-text");
const marker = "anjo-consolador-recovery-20261204-v18";

function showBootError(message) {
  if (errorBox) errorBox.hidden = false;
  if (errorText) { errorText.textContent = message || "O conteúdo não conseguiu iniciar."; errorText.style.whiteSpace = "pre-wrap"; errorText.style.overflowWrap = "anywhere"; errorText.style.maxHeight = "32vh"; errorText.style.overflow = "auto"; }
}

window.addEventListener("error", (event) => {
  if (event instanceof ErrorEvent) showBootError([event.message || "Falha ao carregar o JavaScript.", event.error && event.error.stack].filter(Boolean).join("\n\n"));
});
window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason;
  showBootError([reason && reason.message ? reason.message : "Falha inesperada ao iniciar o aplicativo.", reason && reason.stack].filter(Boolean).join("\n\n"));
});

function appHasMounted() {
  if (!root) return false;
  // The static fallback is present before React starts. Once React takes over,
  // it removes that fallback and renders the actual prayer/navigation UI.
  if (root.querySelector("#anjo-boot-fallback")) return false;
  const text = (root.innerText || root.textContent || "").trim();
  const interactive = root.querySelector("button, nav, main, article, input, [role='tab']");
  return text.length > 40 && !!interactive;
}

setTimeout(() => {
  // Do not require a particular header structure: detail/prayer screens can
  // be fully rendered without a header h1 element.
  if (!appHasMounted()) {
    showBootError("O aplicativo não concluiu a inicialização. Verifique a conexão e use ‘Reiniciar aplicativo’ se a tela continuar vazia.");
  }
}, 18000);

async function clearStaleAppVersionOnce() {
  if (!navigator.onLine) return false;
  try {
    if (localStorage.getItem(marker) === "1") return false;
    localStorage.setItem(marker, "1");
  } catch {
    return false;
  }
  let changed = false;
  const appBase = new URL("./", location.href);
  const expectedWorker = new URL("sw.js", appBase);
  if ("serviceWorker" in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    for (const registration of registrations) {
      const scope = new URL(registration.scope);
      const worker = registration.active || registration.waiting || registration.installing;
      const script = worker && worker.scriptURL ? new URL(worker.scriptURL) : null;
      if (scope.origin === appBase.origin && scope.pathname === appBase.pathname &&
          script && script.origin === expectedWorker.origin && script.pathname === expectedWorker.pathname) {
        changed = (await registration.unregister()) || changed;
      }
    }
  }
  if ("caches" in window) {
    const keys = await caches.keys();
    for (const key of keys) {
      if (key.startsWith("anjo-consolador-")) changed = (await caches.delete(key)) || changed;
    }
  }
  return changed;
}

async function boot() {
  try {
    const cleared = await clearStaleAppVersionOnce();
    if (cleared) {
      location.reload();
      return;
    }
    await import("./index-oracoes-20261204-oracoes-selecao-organizada.js");
    await import("./pwa.js");
  } catch (error) {
    showBootError([error && error.message ? error.message : "Não foi possível carregar os arquivos do aplicativo.", error && error.stack].filter(Boolean).join("\n\n"));
  }
}

boot();
