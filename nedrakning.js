// Nedräkning som räknas från klockslag, så att den går rätt även om telefonen
// stryper appen i bakgrunden. Tillståndet är ett vanligt objekt som går att
// spara. Alla tider är i millisekunder.

export const nyNedrakning = (langd) => ({ langd, kvar: langd, slut: null });

export const tidKvar = (t, nu) => Math.max(0, t.slut === null ? t.kvar : t.slut - nu);

export const gar = (t, nu) => t.slut !== null && t.slut > nu;

export function starta(t, nu) {
  const kvar = tidKvar(t, nu) || t.langd;
  return { ...t, kvar, slut: nu + kvar };
}

export const pausa = (t, nu) => ({ ...t, kvar: tidKvar(t, nu), slut: null });

export function tidText(ms) {
  const s = Math.ceil(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}
