(() => {
  "use strict";
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (installed) return;
  let hidden = false;
  try { hidden = sessionStorage.getItem("install_later") === "1"; } catch (_) {}
  if (hidden) return;

  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  let promptEvent = null;
  const box = document.createElement("div");
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Installer WINGAME");
  box.style.cssText = "position:fixed;z-index:9999;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top,0px));max-width:420px;margin:auto;background:#fff;color:#172033;border-radius:16px;padding:14px;box-shadow:0 12px 36px rgba(16,22,58,.35);display:none";
  box.innerHTML = '<div style="display:flex;gap:12px;align-items:center"><img src="/icon-192.png" alt="" width="48" height="48" style="border-radius:12px"><div><strong>Installer WINGAME</strong><div id="wgText" style="font-size:14px">Jouez au Ludo, aux Dames et au Morpion depuis votre écran d’accueil.</div></div></div><div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px"><button type="button" id="wgLater" style="border:0;background:none;color:#172033;padding:10px 14px;font:inherit">Plus tard</button><button type="button" id="wgGo" style="border:0;border-radius:10px;background:#182b49;color:#fff;padding:10px 18px;font:inherit;font-weight:700">Installer</button></div>';
  document.body.appendChild(box);
  const show = () => { box.style.display = "block"; };
  const hide = () => { box.style.display = "none"; };

  addEventListener("beforeinstallprompt", e => { e.preventDefault(); promptEvent = e; show(); });
  addEventListener("appinstalled", hide);
  setTimeout(show, 2500);

  box.querySelector("#wgLater").onclick = () => {
    hide();
    try { sessionStorage.setItem("install_later", "1"); } catch (_) {}
  };
  box.querySelector("#wgGo").onclick = async () => {
    if (promptEvent) {
      promptEvent.prompt();
      await promptEvent.userChoice;
      promptEvent = null;
      hide();
      return;
    }
    box.querySelector("#wgText").textContent = ios
      ? "Touchez le bouton Partager, puis « Sur l’écran d’accueil »."
      : "Ouvrez le menu ⋮ de Chrome, puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».";
  };
})();
