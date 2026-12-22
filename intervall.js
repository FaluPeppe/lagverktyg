// Intervallpass: block med löpning och vila som upprepas ett antal varv.
// Var man är räknas ur förfluten tid, så att klockan går rätt även om appen
// har legat i bakgrunden.

// Passet som en platt lista med steg. Med hoppaSistaVila utgår en vila allra sist.
export function stegLista({ block, varv, hoppaSistaVila = true }) {
  const steg = [];
  for (let v = 1; v <= varv; v++) block.forEach(b => steg.push({ typ: b.typ, langd: b.sekunder * 1000, varv: v }));
  if (hoppaSistaVila && steg.length > 1 && steg.at(-1).typ === "vila") steg.pop();
  return steg;
}

export const totalTid = (steg) => steg.reduce((summa, s) => summa + s.langd, 0);

// Vilket steg man är i och hur mycket som återstår av det. klar = passet slut.
export function lage(steg, forflutet) {
  let start = 0;
  for (let i = 0; i < steg.length; i++) {
    if (forflutet < start + steg[i].langd) return { index: i, steg: steg[i], kvar: start + steg[i].langd - forflutet, klar: false };
    start += steg[i].langd;
  }
  return { index: steg.length - 1, steg: steg.at(-1), kvar: 0, klar: true };
}
