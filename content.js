// Clique sur "Oui" dans la popup "Vidéo mise en pause. Poursuivre la lecture ?"
// (ytmusic-you-there-renderer, dans un tp-yt-paper-dialog de ytmusic-popup-container).

const LOG = "[ytm-autoresume]";
let lastClick = 0;
let scheduled = false;

function isVisible(el) {
  return el.getClientRects().length > 0;
}

function tryResume() {
  scheduled = false;
  const renderer = document.querySelector("ytmusic-you-there-renderer");
  if (!renderer || !isVisible(renderer)) return;

  const button =
    renderer.querySelector("yt-button-renderer[dialog-confirm] button") ||
    renderer.querySelector(".actions button");
  if (!button) return;

  const now = Date.now();
  if (now - lastClick < 2000) return;
  lastClick = now;

  button.click();
  console.info(LOG, "popup de pause fermée, lecture reprise");
}

function schedule() {
  if (scheduled) return;
  scheduled = true;
  setTimeout(tryResume, 250);
}

new MutationObserver(schedule).observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ["style", "aria-hidden", "opened"],
});

// Filet de sécurité si une mutation passe à travers.
setInterval(tryResume, 5000);
