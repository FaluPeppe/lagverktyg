// Fördelar spelare i lag. Ren logik utan DOM och serveranrop. Delas mellan
// Spelarstatus ledarapp och Poängräknarapp (repot lagverktyg).

export function blanda(lista, slump = Math.random) {
  const kopia = [...lista];
  for (let i = kopia.length - 1; i > 0; i--) {
    const j = Math.floor(slump() * (i + 1));
    [kopia[i], kopia[j]] = [kopia[j], kopia[i]];
  }
  return kopia;
}

// spelare: [{ id, ... }]. Returnerar Map id -> lagets index (0..antal-1).
// vardeFn(spelare) ger t.ex. positionen. Utan den är det ren slump. Spelare
// med samma värde sprids jämnt, eller hålls ihop om hallIhop är satt.
export function fordela(spelare, antal, { vardeFn = null, hallIhop = false, slump = Math.random } = {}) {
  const lag = new Map();
  if (!vardeFn) {
    blanda(spelare, slump).forEach((s, i) => lag.set(s.id, i % antal));
    return lag;
  }
  const hinkar = new Map();
  spelare.forEach(s => {
    const varde = vardeFn(s);
    if (!hinkar.has(varde)) hinkar.set(varde, []);
    hinkar.get(varde).push(s);
  });
  if (!hallIhop) {
    let nasta = 0;
    hinkar.forEach(hink => blanda(hink, slump).forEach(s => lag.set(s.id, nasta++ % antal)));
    return lag;
  }
  // Största gruppen först, alltid till det lag som just då har färst.
  const storlek = Array(antal).fill(0);
  [...hinkar.values()].sort((a, b) => b.length - a.length).forEach(hink => {
    const minst = storlek.indexOf(Math.min(...storlek));
    hink.forEach(s => lag.set(s.id, minst));
    storlek[minst] += hink.length;
  });
  return lag;
}
