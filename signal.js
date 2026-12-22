// Ljud och vibration när en tid är slut. forberedLjud måste anropas från ett
// tryck, annars tillåter telefonen inget ljud. iPhone kan inte vibrera.

let ljud = null;

export function forberedLjud() {
  try {
    ljud ||= new (window.AudioContext || window.webkitAudioContext)();
    ljud.resume();
  } catch (fel) { /* ljud är en bonus */ }
}

export function signalera() {
  try { navigator.vibrate?.([300, 150, 300]); } catch (fel) { /* ofarligt */ }
  if (!ljud) return;
  ljud.resume().then(() => [0, 0.35, 0.7].forEach(start => {
    const ton = ljud.createOscillator();
    const styrka = ljud.createGain();
    ton.type = "square";
    ton.frequency.value = 880;
    styrka.gain.value = 0.5;
    ton.connect(styrka).connect(ljud.destination);
    ton.start(ljud.currentTime + start);
    ton.stop(ljud.currentTime + start + 0.22);
  })).catch(() => {});
}
