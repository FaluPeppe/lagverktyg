# lagverktyg

Gemensam logik för Spelarstatus ledarapp och Poängräknarapp. Kopplas in som
git submodule.

**Regler:** ingen DOM, inga serveranrop, inga adresser, nycklar eller
spelaruppgifter. Varje app sköter själv hämtning, sparande och skärmar.

- `lagindelning.js`: fördelar spelare i lag (slump, jämnt efter t.ex.
  position, eller hålla ihop dem).

Testa med `npm test`.

Efter en ändring här väljer varje app själv när den uppdaterar:
`git submodule update --remote`, sedan commit och push i appen.
