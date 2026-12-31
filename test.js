"use strict";
const assert = require("assert");
const { cpaTcpa, evaluar } = require("./app.js");

const propio = { x: 0, y: 0, rumbo: 0, velocidad: 10 };

// De frente y en la misma línea: CPA 0, se encuentran a mitad de camino
// (8 millas a 20 nudos relativos = 24 min).
let r = cpaTcpa(propio, { x: 0, y: 8, rumbo: 180, velocidad: 10 });
assert.ok(Math.abs(r.cpa) < 1e-9, "CPA frontal debe ser 0");
assert.ok(Math.abs(r.tcpaMin - 24) < 1e-9, "TCPA frontal debe ser 24 min");
assert.strictEqual(evaluar(propio, { x: 0, y: 8, rumbo: 180, velocidad: 10 }).riesgo,
  "ALTO: maniobrar ya");

// Paralelo, mismo rumbo y velocidad: distancia constante.
r = cpaTcpa(propio, { x: 2, y: 0, rumbo: 0, velocidad: 10 });
assert.strictEqual(r.cpa, 2);
assert.strictEqual(r.acercandose, false);

// Más rápido por la proa alejándose: sin riesgo.
r = cpaTcpa(propio, { x: 0, y: 3, rumbo: 0, velocidad: 12 });
assert.strictEqual(r.acercandose, false);

// Cruzando por la proa a distancia segura: CPA mayor que 1.5 millas.
r = evaluar(propio, { x: 6, y: 6, rumbo: 270, velocidad: 6 });
assert.ok(r.cpa > 1.5, "CPA cruzando lejos debe superar 1.5 millas");

console.log("Todas las pruebas pasan");
