import assert from "node:assert/strict";
import test from "node:test";
import { parseQuotationText } from "../lib/quotationParser.ts";

const cases = [
  {
    name: "Segubeca variable",
    text: "ESTUDIO DE VIDA INDIVIDUAL GENERAR ESTUDIO SEGUBECA 18 Titular VALENTINA NAZARIO No 14/02/2018 8 8 Femenino No Contratante ALEJANDRO NAZARIO No 06/03/1998 28 26 Masculino No Cobertura Asegurada SEGUBECA 18 (SEGUBECA 18) 10 años 30,000 3,385.92 Prima Total Anual 3,744.33",
    expected: { family: "segubeca", client: "VALENTINA NAZARIO", contractor: "ALEJANDRO NAZARIO", age: 8, term: 10, goal: 30000, premium: 3744.33, currency: "UDI" },
  },
  {
    name: "Imagina desglose",
    text: "Desglose del Seguro Datos del cliente Asegurado: GEOVANNI CELSO PEREZ LAZCANO Fecha de nacimiento: 06/04/1983 Edad:43 Género: Masculino Fumador:No Opción de liquidación: Pago único Moneda:UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 22 años 75,000 5,364.00 Prima Total Anual 6,125",
    expected: { family: "imagina", client: "GEOVANNI CELSO PEREZ LAZCANO", age: 43, term: 22, goal: 75000, premium: 6125, currency: "UDI" },
  },
  {
    name: "ORVI",
    text: "ORVI 99 10 UDIS ESTUDIO DE VIDA INDIVIDUAL Titular ADOLFO GUERRERO 28/08/1991 34 Masculino No Cobertura Asegurada ORVI 99 10 UDIS (ORVI 99 10 UDIS) 68 años 90,000 3,484.27 Prima Total Anual 4,026.72",
    expected: { family: "orvi", client: "ADOLFO GUERRERO", age: 34, term: 10, goal: 90000, premium: 4026.72, currency: "UDI" },
  },
  {
    name: "Alfa Medical pesos",
    text: "Alfa Medical es un Seguro de Gastos Médicos Mayores Acabas de cotizar un plan: PLENO Zona: Occidente Suma Asegurada: $170,000,000 Pesos Moneda: Pesos Titular: JOSE LUIS DOMINGUEZ Masculino 51 Normal Anual: $25,000.00 PRIMA ANUAL $142,747.64",
    expected: { family: "medical", planName: "PLENO", client: "JOSE LUIS DOMINGUEZ", age: 51, term: 1, goal: 170000000, premium: 142747.64, currency: "MXN" },
  },
  {
    name: "Alfa Medical Flex",
    text: "Alfa Medical Flex es un Seguro de Gastos Médicos Mayores Acabas de cotizar un plan : ALFA MEDICAL FLEX A Zona:Centro-Sur Suma Asegurada: $170,000,000 Pesos Moneda: Pesos Titular: ESTEFANIA PEREZ CASELIN Femenino 31 Normal $22,815.13 PRIMA ANUAL $28,232.82",
    expected: { family: "medical", planName: "ALFA MEDICAL FLEX A", client: "ESTEFANIA PEREZ CASELIN", age: 31, term: 1, goal: 170000000, premium: 28232.82, currency: "MXN" },
  },
];

for (const item of cases) test(`extracts ${item.name}`, () => {
  const parsed = parseQuotationText(item.text);
  for (const [key, value] of Object.entries(item.expected)) assert.equal(parsed[key], value, key);
  assert.equal(parsed.confidence, "high");
});
