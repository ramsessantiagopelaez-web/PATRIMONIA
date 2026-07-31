import assert from "node:assert/strict";
import test from "node:test";
import { parseQuotationText } from "../lib/quotationParser.ts";

const cases = [
  {
    name: "ORVI 99 10 UDIS for Dominic Nieto",
    text: "ORVI 99 10 UDIS ESTUDIO DE VIDA INDIVIDUAL UDI Datos generales Titular DOMINIC NIETO 30/07/2014 12 Masculino No Coberturas Plazo de Cobertura Suma Asegurada Prima Anualizada ORVI 99 10 UDIS (ORVI 99 10 UDIS) 88 años 90,000 2,091.77 Beneficio de Asistencia Médica (BAM UI) 1 REN Amparado SIN COSTO Apoyo en Vida (AV UI) 1 REN Amparado SIN COSTO Prima Total Anual 2,091.77",
    expected: { family: "orvi", planName: "ORVI 99 10 UDIS", client: "DOMINIC NIETO", age: 12, term: 10, goal: 90000, premium: 2091.77, currency: "UDI" },
  },
  {
    name: "Realiza Creciente for Mario Roldan",
    text: "DESGLOSE DEL SEGURO Información MARIO ROLDAN TITULAR Fecha de Nacimiento: 18/05/1969 Edad: 57 Sexo: MASCULINO Fumador: No Generalidades del seguro Producto: REALIZA CRECIENTE Prima Básica: 27,277 UDI Perfil: Personalizada Forma de Pago: ANUAL Prima Planeada: 6,427 UDI Suma Asegurada: 850,000 UDI Prima Total: 33,704 UDI Coberturas REALIZA CRECIENTE REALIZA CRECIENTE 84 850,000 26,257 BAM UI 1 Amparado 0 BMA 65 850,000 1,020",
    expected: { family: "other", planName: "REALIZA CRECIENTE", client: "MARIO ROLDAN", age: 57, term: 28, goal: 850000, premium: 33704, currency: "UDI" },
  },
  {
    name: "ORVI 99 10 UDIS for Maragarito Oropeza",
    text: "ORVI 99 10 UDIS ESTUDIO DE VIDA INDIVIDUAL UDI Datos generales Titular MARAGARITO OROPEZA 30/07/1971 55 Masculino No Coberturas Plazo de Cobertura Suma Asegurada Prima Anualizada ORVI 99 10 UDIS (ORVI 99 10 UDIS) 47 años 380,000 24,108.52 Beneficio de Asistencia Médica (BAM UI) 1 REN Amparado SIN COSTO Beneficio de Pago de Suma Asegurada por Invalidez y Exención de pago de primas por Invalidez Total y Permanente (BITAE) 7 años 380,000 6,124.10 Apoyo en Vida (AV UI) 1 REN Amparado SIN COSTO Beneficio por Muerte Accidental (BMA) 12 años 380,000 657.40 Prima Total Anual 30,890.02",
    expected: { family: "orvi", planName: "ORVI 99 10 UDIS", client: "MARAGARITO OROPEZA", age: 55, term: 10, goal: 380000, premium: 30890.02, currency: "UDI" },
  },
  {
    name: "Objetivo Vida 380000 for Maragarito Oropeza",
    text: "Escenarios económicos Objetivo Vida Contratante: MARAGARITO OROPEZA Asegurado: MARAGARITO OROPEZA Edad: 55 años Fumador: NO Fecha de nacimiento: 30/07/1971 Sexo: Masculino Generalidades Producto: Objetivo Vida Prima básica anual: 15,995 Forma de pago: Anual Prima adicional anual: 100,000 Suma Asegurada: 380,000 Prima total anual: 115,995 Coberturas OBJETIVO VIDA OBJETIVO VIDA 45 años 380,000 13,115 BAM UI 1 REN Amparado 0 BAIT 5 años 100,000 1,071 AV UI 1 REN Amparado 0 BIT 5 años Amparado 1,679 BMA 10 años 100,000 130 Meta: Ahorro Meta: 0 Año Meta: 0 Periodo de pago de primas: 10 años Moneda: UDI Tasa de interés actual: 3.46%",
    expected: { family: "objetivoVida", planName: "Objetivo Vida", client: "MARAGARITO OROPEZA", contractor: "MARAGARITO OROPEZA", age: 55, term: 10, goal: 380000, premium: 115995, currency: "UDI", savingsGoal: 0, goalYear: 0, objectiveName: "Ahorro", interestRate: 3.46 },
  },
  {
    name: "Objetivo Vida for Maragarito Oropeza",
    text: "Escenarios económicos Objetivo Vida Contratante: MARAGARITO OROPEZA Asegurado: MARAGARITO OROPEZA Edad: 55 años Fumador: NO Fecha de nacimiento: 30/07/1971 Sexo: Masculino Generalidades Producto: Objetivo Vida Prima básica anual: 5,310 Forma de pago: Anual Prima adicional anual: 50,000 Suma Asegurada: 100,000 Prima total anual: 55,310 Coberturas OBJETIVO VIDA OBJETIVO VIDA 45 años 100,000 3,643 BAM UI 1 REN Amparado 0 BAIT 5 años 100,000 1,071 AV UI 1 REN Amparado 0 BIT 5 años Amparado 466 BMA 10 años 100,000 130 Meta: Ahorro Meta: 0 Año Meta: 0 Periodo de pago de primas: 10 años Moneda: UDI Tasa de interés actual: 3.46%",
    expected: { family: "objetivoVida", planName: "Objetivo Vida", client: "MARAGARITO OROPEZA", contractor: "MARAGARITO OROPEZA", age: 55, term: 10, goal: 100000, premium: 55310, currency: "UDI", savingsGoal: 0, goalYear: 0, objectiveName: "Ahorro", interestRate: 3.46 },
  },
  {
    name: "Imagina Ser 65 Pagos Limitados 10 for Maragarito Oropeza",
    text: "Desglose del Seguro Datos del cliente Asegurado: MARAGARITO OROPEZA Fecha de nacimiento: 30/07/1971 Edad: 55 Género: Masculino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 (CON DESCUENTO) 10 años 389,999 35,443.11 Menos descuento 0.00 Prima anual con descuento 35,443.11 BAM UI 1 REN Amparado 0.00 AV UI 1 REN Amparado 0.00 BIT 65 10 años Amparado 1,419.89 BMA 65 10 años 389,999 374.40 BAIT 65 10 años 389,999 4,149.59 Prima Total Anual con descuento 41,387",
    expected: { family: "imagina", planName: "IMAGINA SER 65 PAGOS LIMITADOS 10 (CON DESCUENTO)", client: "MARAGARITO OROPEZA", age: 55, term: 10, goal: 389999, premium: 41387, currency: "UDI" },
  },
  {
    name: "Imagina Ser 65 Pagos Limitados 10 for Diana Sanchez 350000",
    text: "Desglose del Seguro Datos del cliente Asegurado: DIANA SANCHEZ Fecha de nacimiento: 23/08/1995 Edad: 30 Género: Femenino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 35 años 350,000 19,936.00 BAM UI 1 REN Amparado 0.00 AV UI 1 REN Amparado 0.00 BIT 65 10 años Amparado 292.22 BMA 65 35 años 350,000 1,176.00 BAIT 65 35 años 350,000 1,457.75 Prima Total Anual 22,862",
    expected: { family: "imagina", planName: "IMAGINA SER 65 PAGOS LIMITADOS 10", client: "DIANA SANCHEZ", age: 30, term: 35, goal: 350000, premium: 22862, currency: "UDI" },
  },
  {
    name: "Imagina Ser 70 for Ma. Isabel Blas Rosas",
    text: "Desglose del Seguro Datos del cliente Asegurado: MA. ISABEL BLAS ROSAS Fecha de nacimiento: 08/07/1967 Edad: 59 Género: Femenino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 70 11 años 150,000 14,205.00 BAM UI 1 REN Amparado 0.00 BIT 65 6 años Amparado 1,733.01 BMA 70 11 años 150,000 180.00 BAIT 65 6 años 150,000 4,323.00 Prima Total Anual 20,441",
    expected: { family: "imagina", planName: "IMAGINA SER 70", client: "MA. ISABEL BLAS ROSAS", age: 59, term: 11, goal: 150000, premium: 20441, currency: "UDI" },
  },
  {
    name: "Imagina Ser 70 PPR proposal for Mario Roldan",
    text: "Desglose del Seguro Datos del cliente Asegurado: Mario Roldan Fecha de nacimiento: 18/05/1969 Edad: 57 Género: Masculino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 70 13 años 201,000 15,422.73 BAM UI 1 REN Amparado 0.00 BIT 65 8 años Amparado 1,727.35 BMA 70 13 años 201,000 241.20 BAIT 65 8 años 201,000 4,323.51 Prima Total Anual 21,715",
    expected: { family: "imagina", planName: "IMAGINA SER 70", client: "Mario Roldan", age: 57, term: 13, goal: 201000, premium: 21715, currency: "UDI" },
  },
  {
    name: "Imagina Ser 70 for Joel Diaz",
    text: "Desglose del Seguro Datos del cliente Asegurado: Joel Diaz Fecha de nacimiento: 27/08/1968 Edad: 57 Género: Masculino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 70 13 años 150,000 11,509.50 BAM UI 1 REN Amparado 0.00 BIT 65 8 años Amparado 1,289.06 BMA 70 13 años 150,000 180.00 BAIT 65 8 años 150,000 3,226.50 Prima Total Anual 16,205",
    expected: { family: "imagina", planName: "IMAGINA SER 70", client: "Joel Diaz", age: 57, term: 13, goal: 150000, premium: 16205, currency: "UDI" },
  },
  {
    name: "Imagina Ser 70 base for Joel Diaz",
    text: "Desglose del Seguro Datos del cliente Asegurado: Joel Diaz Fecha de nacimiento: 27/08/1968 Edad: 57 Género: Masculino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 70 13 años 150,000 11,509.50 BAM UI 1 REN Amparado 0.00 BIT 65 8 años Amparado 1,289.06 Prima Total Anual 12,799",
    expected: { family: "imagina", planName: "IMAGINA SER 70", client: "Joel Diaz", age: 57, term: 13, goal: 150000, premium: 12799, currency: "UDI" },
  },
  {
    name: "ORVI 99 UDIS for Matilde Torres",
    text: "ORVI 99 UDIS ESTUDIO DE VIDA INDIVIDUAL UDI Datos generales Titular Matilde Torres No 03/03/1972 54 Femenino No Coberturas Plazo de Cobertura Suma Asegurada Prima Anualizada ORVI 99 UDIS (ORVI 99 UDIS) 47 años 226,000 5,776.88 ADAPTA (ADAPTA) 5 REN 100,000 728.14 Prima Total Anual 7,571.57",
    expected: { family: "orvi", planName: "ORVI 99 UDIS", client: "Matilde Torres", age: 54, term: 47, goal: 226000, premium: 7571.57, currency: "UDI" },
  },
  {
    name: "Imagina Ser 65 Pagos Limitados 10 for Zuriel Oropeza",
    text: "Desglose del Seguro Datos del cliente Asegurado: ZURIEL OROPEZA Fecha de nacimiento: 30/07/2004 Edad:22 Género: Masculino Fumador:No Opción de liquidación: Pago único Moneda:UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 43 años 940,000 47,958.80 BAM UI 1 REN Amparado 0.00 AV UI 1 REN Amparado 0.00 BIT 65 10 años Amparado 702.98 BMA 65 43 años 940,000 3,880.32 BAIT 65 43 años 940,000 4,159.22 Prima Total Anual 56,701",
    expected: { family: "imagina", planName: "IMAGINA SER 65 PAGOS LIMITADOS 10", client: "ZURIEL OROPEZA", age: 22, term: 43, goal: 940000, premium: 56701, currency: "UDI" },
  },
  {
    name: "Imagina Ser 65 Pagos Limitados 10 for Maycol Oropeza",
    text: "Desglose del Seguro Datos del cliente Asegurado: MAYCOL OROPEZA Fecha de nacimiento: 30/07/1993 Edad:33 Género: Masculino Fumador:No Opción de liquidación: Pago único Moneda:UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 (CON DESCUENTO) 32 años 779,999 46,542.54 Menos descuento 0.00 Prima anual con descuento 46,542.54 BAM UI 1 REN Amparado 0.00 AV UI 1 REN Amparado 0.00 BIT 65 10 años Amparado 682.22 BMA 65 32 años 779,999 2,396.16 BAIT 65 32 años 779,999 3,494.40 Prima Total Anual con descuento 53,115",
    expected: { family: "imagina", planName: "IMAGINA SER 65 PAGOS LIMITADOS 10 (CON DESCUENTO)", client: "MAYCOL OROPEZA", age: 33, term: 32, goal: 779999, premium: 53115, currency: "UDI" },
  },
  {
    name: "Imagina Ser 65 Pagos Limitados 10 for Jerry Oropeza",
    text: "Desglose del Seguro Datos del cliente Asegurado: JERRY OROPEZA Fecha de nacimiento: 30/07/1989 Edad:37 Género: Masculino Fumador:No Opción de liquidación: Pago único Moneda:UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 28 años 779,000 49,824.84 BAM UI 1 REN Amparado 0.00 AV UI 1 REN Amparado 0.00 BIT 65 10 años Amparado 730.33 BMA 65 28 años 779,000 2,093.95 BAIT 65 28 años 779,000 3,710.22 Prima Total Anual 56,359",
    expected: { family: "imagina", planName: "IMAGINA SER 65 PAGOS LIMITADOS 10", client: "JERRY OROPEZA", age: 37, term: 28, goal: 779000, premium: 56359, currency: "UDI" },
  },
  {
    name: "Imagina Ser 65 Pagos Limitados 10 for Ana Belen",
    text: "Desglose del Seguro Datos del cliente Asegurado: Ana Belen Venegas Fecha de nacimiento: 22/04/1988 Edad: 38 Género: Femenino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 27 años 115,000 7,491.10 BAM UI 1 REN Amparado 0.00 AV UI 1 REN Amparado 0.00 BIT 65 10 años Amparado 109.80 BMA 65 27 años 115,000 298.08 BAIT 65 27 años 115,000 539.03 Prima Total Anual 8,438",
    expected: { family: "imagina", planName: "IMAGINA SER 65 PAGOS LIMITADOS 10", client: "Ana Belen Venegas", age: 38, term: 27, goal: 115000, premium: 8438, currency: "UDI" },
  },
  {
    name: "Imagina Ser 65 Pagos Limitados 10 for Diana Sanchez",
    text: "Desglose del Seguro Datos del cliente Asegurado: DIANA SANCHEZ Fecha de nacimiento: 23/08/1995 Edad: 30 Género: Femenino Fumador: No Opción de liquidación: Pago único Moneda: UDI Coberturas Cobertura Plazo de cobertura Suma asegurada Prima anual IMAGINA SER 65 PAGOS LIMITADOS 10 (CON DESCUENTO) 35 años 174,100 9,916.74 BAM UI 1 REN Amparado 0.00 AV UI 1 REN Amparado 0.00 BIT 65 10 años Amparado 145.36 BMA 65 35 años 174,100 584.98 BAIT 65 35 años 174,100 725.13 Prima Total Anual con descuento 11,372",
    expected: { family: "imagina", planName: "IMAGINA SER 65 PAGOS LIMITADOS 10 (CON DESCUENTO)", client: "DIANA SANCHEZ", age: 30, term: 35, goal: 174100, premium: 11372, currency: "UDI" },
  },
  {
    name: "Dotal 10 UDIS for Mario Roldan",
    text: "DOTAL 10 UDIS ESTUDIO DE VIDA INDIVIDUAL UDI Datos generales Titular Mario Roldan 18/05/1969 57 Masculino No Coberturas Plazo de Cobertura Suma Asegurada Prima Anualizada DOTAL 10 UDIS (DOTAL 10 UDIS) 10 años 311,262 31,910.38 Beneficio por Muerte Accidental (BMA) 10 años 311,262 373.51 Prima Total Anual 32,283.89",
    expected: { family: "other", planName: "DOTAL 10 UDIS", client: "Mario Roldan", age: 57, term: 10, goal: 311262, premium: 32283.89, currency: "UDI" },
  },
  {
    name: "Dotal 10 UDIS for Diana Sanchez",
    text: "DOTAL 10 UDIS ESTUDIO DE VIDA INDIVIDUAL UDI Datos generales Titular DIANA SANCHEZ 23/08/1995 30 Femenino No Coberturas Plazo de Cobertura Suma Asegurada Prima Anualizada DOTAL 10 UDIS (DOTAL 10 UDIS) 10 años 112,600 11,250.99 BAM UI 1 REN Amparado SIN COSTO BAIT 60 P 10 años 65,000 48.10 AV UI 1 REN Amparado SIN COSTO BIT 60 P 10 años Amparado 51.75 BMA 10 años 112,600 135.12 Prima Total Anual 11,485.96",
    expected: { family: "other", planName: "DOTAL 10 UDIS", client: "DIANA SANCHEZ", age: 30, term: 10, goal: 112600, premium: 11485.96, currency: "UDI" },
  },
  {
    name: "Star Dotal a 10 años for Joel Diaz",
    text: "Star Dotal a 10 años ESTUDIO DE VIDA INDIVIDUAL UDI Titular Joel Diaz 27/08/1968 57 Masculino No Cobertura Asegurada Star Dotal a 10 años (Star Dotal a 10 años) 10 años 95,000 10,131.85 Beneficio de Asistencia Médica (BAM UI) 1 REN Amparado SIN COSTO Beneficio por Muerte Accidental (BMA) 10 años 95,000 114.00 Prima Total Anual 10,245.85",
    expected: { family: "other", planName: "Star Dotal a 10 años", client: "Joel Diaz", age: 57, term: 10, goal: 95000, premium: 10245.85, currency: "UDI" },
  },
  {
    name: "Imagina Ser 70 con descuento",
    text: "Desglose del Seguro GEOVANNI CELSO PEREZ LAZCANO Fecha de nacimiento: Género: Fumador: Edad:18/05/1969 57 Masculino No Mario Roldan Asegurado: Datos del cliente Opción de liquidación: Pago único Moneda: UDI Prima anual Suma asegurada Plazo de cobertura Cobertura Coberturas IMAGINA SER 70 (CON DESCUENTO) 13 años 227,463 17,453.24 BAM UI 1 REN Amparado 0.00 BIT 65 8 años Amparado 1,954.76 BMA 70 13 años 227,463 272.96 BAIT 65 8 años 227,463 4,892.73 Prima Total Anual con descuento 24,574",
    expected: { family: "imagina", planName: "IMAGINA SER 70 (CON DESCUENTO)", client: "Mario Roldan", age: 57, term: 13, goal: 227463, premium: 24574, currency: "UDI" },
  },
  {
    name: "ORVI 99 10 Pagos",
    text: "ESTUDIO DE VIDA INDIVIDUAL Orvi 99 10 Pagos UDI Titular Nanci Moreira Ramos 23/07/1968 58 Femenino No Coberturas Suma Asegurada Plazo de Cobertura Prima Anualizada Orvi 99 10 Pagos (Orvi 99 10 Pagos) 47 años 60,000 4,160.29 Beneficio de Asistencia Médica (BAM UI) 1 REN Amparado SIN COSTO 4,160.29Prima Total Anual",
    expected: { family: "orvi", planName: "Orvi 99 10 Pagos", client: "Nanci Moreira Ramos", age: 58, term: 10, goal: 60000, premium: 4160.29, currency: "UDI" },
  },
  {
    name: "Objetivo Vida",
    text: "Comportamiento general del seguro Objetivo Vida Contratante: Asegurado: Nanci Moreira Ramos Nanci Moreira Ramos Fecha de nacimiento: Edad: Fumador: Sexo:23/07/1968 58 años NO Femenino Generalidades del seguro Producto: Objetivo Vida Forma de pago: Anual Suma Asegurada: 100,000 Prima básica anual: 4,294 Prima adicional anual: 1,586 Prima total anual: 5,880 OBJETIVO VIDA OBJETIVO VIDA 100,000 4,29442 años Resumen de Meta Meta: Retiro Año Meta: 10 Ahorro Meta: 1,000 Periodo de pago de primas: 42 años Moneda: UDI Intereses Ganados (3.46%) 1 58 $5,880 $0 $2,984 $146 $1,656 $100,000 $102,984",
    expected: { family: "objetivoVida", planName: "Objetivo Vida", client: "Nanci Moreira Ramos", contractor: "Nanci Moreira Ramos", age: 58, term: 42, goal: 100000, premium: 5880, currency: "UDI", savingsGoal: 1000, goalYear: 10, objectiveName: "Retiro", interestRate: 3.46, deathBenefitType: "creciente" },
  },
  {
    name: "ORVI 99 10 UDIS for Joel Diaz",
    text: "ORVI 99 10 UDIS ESTUDIO DE VIDA INDIVIDUAL UDI Titular Joel Diaz 27/08/1968 57 Masculino No Coberturas Plazo de Cobertura Suma Asegurada Prima Anualizada ORVI 99 10 UDIS (ORVI 99 10 UDIS) 45 años 113,721 8,050.64 Beneficio de Asistencia Médica (BAM UI) 1 REN Amparado SIN COSTO Beneficio por Muerte Accidental (BMA) 10 años 113,721 176.27 Prima Total Anual 8,226.91",
    expected: { family: "orvi", planName: "ORVI 99 10 UDIS", client: "Joel Diaz", age: 57, term: 10, goal: 113721, premium: 8226.91, currency: "UDI" },
  },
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
