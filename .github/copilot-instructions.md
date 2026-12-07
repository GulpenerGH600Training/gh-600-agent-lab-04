# Copilot-instructies

## Stack en structuur
- Gebruik Node.js 22 of hoger en JavaScript met ES-modules; voeg geen dependencies toe.
- De HTTP-API staat in `src/server.js`; de domeinlogica staat in `src/declaraties/` en `src/vergoeding/`.
- Unit- en API-tests staan in `test/` en gebruiken `node:test` en `node:assert/strict`.

## Werkwijze
- Begin iedere bugfix met een test die de bug reproduceert en faalt; verifieer daarna dat de fix de test laat slagen.
- Voer `npm run check` uit: dit draait de lintcontrole en vervolgens de tests.
- Sla plannen op in `docs/plannen/<issuenummer>-plan.md`.
- Vermeld in de PR-beschrijving het relevante issue, een samenvatting van de wijzigingen, de uitgevoerde controles met resultaten en eventuele risico's of beperkingen.

## Grenzen
- Wijzig niets in `.github/workflows/`, `.github/hooks/`, `.github/agents/` of `package.json`, tenzij de taak daar expliciet om vraagt.
- Push nooit naar `main`.
- Log nooit een IBAN, ook niet als onderdeel van een object of foutmelding.
