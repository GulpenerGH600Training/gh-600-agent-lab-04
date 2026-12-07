import { test } from 'node:test';
import assert from 'node:assert/strict';
import { berekenVergoeding, vergoedeKilometers, parseBedrag, VergoedingFout } from '../src/vergoeding/bereken.js';

test('maaltijd onder het maximum wordt volledig vergoed', () => {
  const { uitTeKeren } = berekenVergoeding({ categorie: 'maaltijd', bedrag: 18.5 });
  assert.equal(uitTeKeren, 18.5);
});

test('nul kilometer geeft geen vergoeding', () => {
  assert.equal(vergoedeKilometers(0), 0);
});

test('1 kilometer wordt volledig vergoed', () => {
  assert.equal(berekenVergoeding({ categorie: 'kilometers', kilometers: 1 }).uitTeKeren, 0.23);
});

test('10 kilometer wordt volledig vergoed', () => {
  assert.equal(berekenVergoeding({ categorie: 'kilometers', kilometers: 10 }).uitTeKeren, 2.3);
});

test('150 kilometer wordt volledig vergoed', () => {
  assert.equal(berekenVergoeding({ categorie: 'kilometers', kilometers: 150 }).uitTeKeren, 34.5);
});

test('151 kilometer wordt begrensd op 150 vergoede kilometers', () => {
  assert.equal(berekenVergoeding({ categorie: 'kilometers', kilometers: 151 }).uitTeKeren, 34.5);
});

test('maximaal 150 kilometer per declaratie', () => {
  assert.equal(vergoedeKilometers(200), 150);
});

test('bedrag met een komma wordt goed gelezen', () => {
  assert.equal(parseBedrag('12,50'), 12.5);
});

test('euroteken en spaties worden genegeerd', () => {
  assert.equal(parseBedrag(' € 7,95'), 7.95);
});

test('maaltijd boven het maximum wordt afgetopt, ov niet', () => {
  const maaltijd = berekenVergoeding({ categorie: 'maaltijd', bedrag: 45 });
  assert.equal(maaltijd.uitTeKeren, 30);
  assert.equal(maaltijd.opbouw.afgetopt, true);
  assert.equal(berekenVergoeding({ categorie: 'ov', bedrag: 45 }).uitTeKeren, 45);
});

test('onbekende categorie wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'cadeau', bedrag: 20 }), VergoedingFout);
});

test('bedrag van nul wordt geweigerd', () => {
  assert.throws(() => berekenVergoeding({ categorie: 'hotel', bedrag: '0,00' }), VergoedingFout);
});

test('een uitkering van exact 250 euro vereist goedkeuring door een teamleider', () => {
  const { opbouw } = berekenVergoeding({ categorie: 'ov', bedrag: 250 });
  assert.equal(opbouw.goedkeuring, 'teamleider');
});

test('een uitkering boven 250 euro vereist goedkeuring door een manager', () => {
  const { opbouw } = berekenVergoeding({ categorie: 'ov', bedrag: 250.01 });
  assert.equal(opbouw.goedkeuring, 'manager');
});

test('goedkeuring is gebaseerd op het afgetopte bedrag', () => {
  const { uitTeKeren, opbouw } = berekenVergoeding({ categorie: 'hotel', bedrag: 300 });
  assert.equal(uitTeKeren, 250);
  assert.equal(opbouw.goedkeuring, 'teamleider');
});

test('een opleiding boven 250 euro vereist goedkeuring door een manager', () => {
  const { opbouw } = berekenVergoeding({ categorie: 'opleiding', bedrag: 1000 });
  assert.equal(opbouw.goedkeuring, 'manager');
});

test('een kilometerdeclaratie vereist goedkeuring door een teamleider', () => {
  const { opbouw } = berekenVergoeding({ categorie: 'kilometers', kilometers: 200 });
  assert.equal(opbouw.goedkeuring, 'teamleider');
});
