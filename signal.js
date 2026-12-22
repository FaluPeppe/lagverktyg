// Ljud och vibration när en tid är slut. forberedLjud måste anropas från ett
// tryck, annars tillåter telefonen inget ljud. iPhone kan inte vibrera.

let ljud = null;

export function forberedLjud() {
  try {
    ljud ||= new (window.AudioContext || window.webkitAudioContext)();
    ljud.resume();
  } catch (fel) { /* ljud är en bonus */ }
}

// Toner per ljud: [start, längd] i sekunder.
export const LJUD = {
  trippel: { namn: "Tre pip", toner: [[0, 0.22], [0.35, 0.22], [0.7, 0.22]] },
  pip: { namn: "Ett pip", toner: [[0, 0.3]] },
  signal: { namn: "Lång signal", toner: [[0, 1]] },
  ingen: { namn: "Inget ljud", toner: [] },
};

// toner och frekvens (Hz) kan anges för ett eget ljud, annars gäller valet i LJUD.
export function signalera({ ljud: val = "trippel", vibration = true, frekvens = 880, toner = (LJUD[val] || LJUD.trippel).toner } = {}) {
  if (vibration) try { navigator.vibrate?.([300, 150, 300]); } catch (fel) { /* ofarligt */ }
  if (!ljud) return;
  ljud.resume().then(() => toner.forEach(([start, langd]) => {
    const ton = ljud.createOscillator();
    const styrka = ljud.createGain();
    ton.type = "square";
    ton.frequency.value = frekvens;
    styrka.gain.value = 0.5;
    ton.connect(styrka).connect(ljud.destination);
    ton.start(ljud.currentTime + start);
    ton.stop(ljud.currentTime + start + langd);
  })).catch(() => {});
}
