// Håller skärmen tänd så länge någon bett om det. Låset släpps av telefonen
// när appen döljs och tas om när den visas igen.

let lock = null;
let onskad = false;
let lyssnar = false;

async function begar() {
  if (!onskad || lock || !("wakeLock" in navigator) || document.visibilityState !== "visible") return;
  try {
    lock = await navigator.wakeLock.request("screen");
    lock.addEventListener("release", () => { lock = null; });
  } catch (fel) { lock = null; }
}

export function hallVaken() {
  onskad = true;
  if (!lyssnar) {
    lyssnar = true;
    document.addEventListener("visibilitychange", begar);
  }
  begar();
}

export function slappVaken() {
  onskad = false;
  lock?.release().catch(() => {});
  lock = null;
}
