# Detector de colisiones entre buques

Calcula CPA y TCPA entre dos buques y emite aviso de riesgo.

Categoría: Barcos y radares. Proyecto de Carlos Destrades (nonenine6534), parte de su serie de 70 repositorios de práctica.

## Problema que resuelve

Saber si otro buque es un peligro no es mirar la distancia actual, sino
la **distancia mínima a la que pasará** (CPA) y **cuánto falta para ese
momento** (TCPA) si ambos mantienen rumbo y velocidad. Con la posición y
la velocidad relativas (posiciones en millas náuticas, rumbos en grados
con 0 = norte, velocidades en nudos) el detector calcula CPA/TCPA,
distingue los contactos que ya se alejan o van en paralelo y clasifica
el riesgo: alto si pasará a menos de 0.5 millas en menos de 30 minutos.

## Cómo correrlo

```bash
node app.js    # demo
node test.js   # pruebas con assert, sin dependencias
```

## Ejemplo de salida

```text
Carguero de frente | CPA: 0.20 millas | TCPA: 24 min | ALTO: maniobrar ya
Pesquero cruzando | CPA: 3.09 millas | TCPA: 34 min | bajo
Velero alejándose | CPA: 3.16 millas | TCPA: 0 min | sin riesgo (se alejan o van en paralelo)
```

## Nota

Proyecto educativo: supone rumbo y velocidad constantes y no sustituye
al radar, al AIS ni a las reglas de abordaje (COLREG).
