// Statistik över sparade matcher. matcher: [{ id, datum: "ÅÅÅÅ-MM-DD",
// resultat: [{ namn, poang, spelare: [namn], poangPer: [tal] }] }].

const dag = (iso) => new Date(`${iso}T12:00:00Z`);
const iso = (d) => d.toISOString().slice(0, 10);
const flytta = (d, dagar) => new Date(d.getTime() + dagar * 86400000);

// Första och sista datum för en period, sett från idag.
export function periodGranser(period, idag, egna = {}) {
  const nu = dag(idag);
  if (period === "senaste7") return [iso(flytta(nu, -7)), idag];
  if (period === "senaste30") return [iso(flytta(nu, -30)), idag];
  if (period === "forra_veckan") {
    const mandag = flytta(nu, -((nu.getUTCDay() + 6) % 7));
    return [iso(flytta(mandag, -7)), iso(flytta(mandag, -1))];
  }
  if (period === "forra_manaden") {
    const forsta = new Date(Date.UTC(nu.getUTCFullYear(), nu.getUTCMonth() - 1, 1, 12));
    return [iso(forsta), iso(new Date(Date.UTC(nu.getUTCFullYear(), nu.getUTCMonth(), 0, 12)))];
  }
  if (period === "egen") return [egna.fran || "0000-01-01", egna.till || idag];
  return ["0000-01-01", "9999-12-31"];
}

export const iPeriod = (matcher, [fran, till]) => matcher.filter(m => m.datum >= fran && m.datum <= till);

// Poäng och antal matcher per spelare eller per grupp, flest poäng först.
export function summera(matcher, visa) {
  const summa = new Map();
  matcher.forEach(m => {
    const sedda = new Set();
    const lagg = (namn, poang) => {
      const rad = summa.get(namn) || { namn, poang: 0, matcher: 0 };
      rad.poang += poang;
      if (!sedda.has(namn)) { rad.matcher++; sedda.add(namn); }
      summa.set(namn, rad);
    };
    m.resultat.forEach(g => {
      if (visa === "grupp") lagg(g.namn, g.poang);
      else g.spelare.forEach((namn, i) => lagg(namn, g.poangPer?.[i] ?? g.poang));
    });
  });
  return [...summa.values()].sort((a, b) => b.poang - a.poang || a.namn.localeCompare(b.namn, "sv"));
}
