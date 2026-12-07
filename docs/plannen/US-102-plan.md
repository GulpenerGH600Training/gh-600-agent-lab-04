## Doel

Voeg aan de vergoedingsberekening een goedkeuringsniveau toe: declaraties met een uit te keren bedrag boven €250 vereisen goedkeuring door een manager; alle andere declaraties door een teamleider.

## Analyse

- `berekenVergoeding` verwerkt niet-kilometerdeclaraties door eerst het bedrag te lezen en daarna het maximum per categorie toe te passen. Kilometerdeclaraties hebben een aparte return-route.
- De resultaten bevatten een `opbouw`-object, maar daarin staat nog geen goedkeuringsniveau.
- De tarieven en categorie-maxima staan in `src/vergoeding/tarieven.js`; de berekening en bijbehorende unit tests staan in `src/vergoeding/bereken.js` en `test/vergoeding.test.js`.
- De goedkeuringsregel moet het uiteindelijke `uitTeKeren`-bedrag gebruiken, dus na afronding en na een eventueel categor maximum.

## Stappen

1. Voeg in `src/vergoeding/tarieven.js` de constante `GOEDKEURING_DREMPEL` met waarde €250 toe en importeer die in `bereken.js`.
2. Bepaal voor iedere categorie het goedkeuringsniveau aan de hand van het definitieve uit te keren bedrag: `manager` alleen als dat bedrag hoger is dan de drempel, anders `teamleider`. Neem `goedkeuring` op in `opbouw` voor zowel kilometer- als overige declaraties.
3. Voeg in `test/vergoeding.test.js` tests toe voor een uitkering van exact €250,00 (`teamleider`), €250,01 (`manager`), een hoteldeclaratie van €300 die tot €250 wordt afgetopt (`teamleider`), een opleidingsdeclaratie van €1.000 (`manager`) en een kilometerdeclaratie van 200 km (`teamleider`).
4. Controleer dat bestaande vergoedingsgedragingen behouden blijven en laat de wijzigingen na goedkeuring van het plan reviewen voordat ze in een pull request naar `main` worden ingediend. Vermeld in de PR-beschrijving issue US-102, de wijziging, controles en eventuele risico's of beperkingen.

## Tests

- Voer `npm run check` uit; dit draait de lintcontrole en de testsuite.
- Verifieer gericht dat de resultaten de verwachte `opbouw.goedkeuring` bevatten voor €250,00, €250,01, de afgetopte hotelnota van €300, de opleidingsdeclaratie van €1.000 en de kilometerdeclaratie van 200 km.

## Buiten scope

- Wijzigingen buiten `src/vergoeding/` en `test/vergoeding.test.js`.
- Aanpassing van categorie-maxima, andere vergoedingsregels, dependencies of `package.json`.
- Wijzigingen aan workflows of het pushen naar `main`.

## Risico's

- Als de goedkeuringsbeslissing vóór het toepassen van het categor maximum wordt berekend, kan een ingediende hotelnota van €300 ten onrechte naar een manager worden gestuurd.
- De aparte berekeningsroute voor kilometers kan de nieuwe waarde in `opbouw` missen als die niet ook wordt aangepast en getest.

## Open vragen

- Geen; de drempel, vergelijking (`hoger dan €250`) en verwachte uitkomsten zijn in de acceptatiecriteria vastgelegd.
