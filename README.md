# lagverktyg

Gemensam logik för Spelarstatus ledarapp och Poängräknarapp. Kopplas in som
git submodule.

**Regler:** inga skärmar (webbläsarens ljud och skärmlås går bra), inga serveranrop, inga adresser, nycklar eller
spelaruppgifter. Varje app sköter själv hämtning, sparande och skärmar.

- `lagindelning.js`: fördelar spelare i lag (slump, jämnt efter t.ex.
  position, eller hålla ihop dem).
- `nedrakning.js`: nedräkning som går rätt även i bakgrunden.
- `signal.js`: ljud och vibration.
- `skarmvakt.js`: håller skärmen tänd.
- `intervall.js`: intervallpass med löpning och vila.
- `statistik.js`: perioder och summering av sparade matcher.

Testa med `npm test`.

Efter en ändring här väljer varje app själv när den uppdaterar:
`git submodule update --remote`, sedan commit och push i appen.
