// Detector de colisiones entre buques: CPA y TCPA por movimiento relativo.
//
// Cada buque: posición en millas náuticas (x = este, y = norte), rumbo en
// grados (0 = norte, 90 = este) y velocidad en nudos. Con la posición y la
// velocidad relativas se calcula el punto de máxima aproximación (CPA, en
// millas) y el tiempo hasta alcanzarlo (TCPA, en minutos).
"use strict";

function velocidad(buque) {
  const rad = (buque.rumbo * Math.PI) / 180;
  return { vx: buque.velocidad * Math.sin(rad), vy: buque.velocidad * Math.cos(rad) };
}

function cpaTcpa(a, b) {
  const va = velocidad(a), vb = velocidad(b);
  const rx = b.x - a.x, ry = b.y - a.y;          // posición relativa
  const vx = vb.vx - va.vx, vy = vb.vy - va.vy;  // velocidad relativa
  const v2 = vx * vx + vy * vy;
  const distancia = Math.hypot(rx, ry);
  if (v2 === 0) { // mismo rumbo y velocidad: la distancia no cambia
    return { cpa: distancia, tcpaMin: null, acercandose: false };
  }
  const tcpaHoras = -(rx * vx + ry * vy) / v2;
  if (tcpaHoras <= 0) { // el punto más cercano ya pasó: se alejan
    return { cpa: distancia, tcpaMin: 0, acercandose: false };
  }
  const cpa = Math.hypot(rx + vx * tcpaHoras, ry + vy * tcpaHoras);
  return { cpa, tcpaMin: tcpaHoras * 60, acercandose: true };
}

function nivelRiesgo({ cpa, tcpaMin, acercandose }) {
  if (!acercandose) return "sin riesgo (se alejan o van en paralelo)";
  if (cpa < 0.5 && tcpaMin < 30) return "ALTO: maniobrar ya";
  if (cpa < 1.5 && tcpaMin < 60) return "medio: vigilar y preparar maniobra";
  return "bajo";
}

function evaluar(a, b) {
  const r = cpaTcpa(a, b);
  return { ...r, riesgo: nivelRiesgo(r) };
}

if (require.main === module) {
  const propio = { nombre: "Propio", x: 0, y: 0, rumbo: 0, velocidad: 10 };
  const contactos = [
    { nombre: "Carguero de frente", x: 0.2, y: 8, rumbo: 180, velocidad: 10 },
    { nombre: "Pesquero cruzando", x: 6, y: 4, rumbo: 270, velocidad: 6 },
    { nombre: "Velero alejándose", x: 1, y: 3, rumbo: 0, velocidad: 12 },
  ];
  for (const c of contactos) {
    const r = evaluar(propio, c);
    console.log(c.nombre,
      "| CPA:", r.cpa.toFixed(2), "millas",
      "| TCPA:", r.tcpaMin === null ? "-" : r.tcpaMin.toFixed(0) + " min",
      "|", r.riesgo);
  }
}

module.exports = { cpaTcpa, nivelRiesgo, evaluar };
