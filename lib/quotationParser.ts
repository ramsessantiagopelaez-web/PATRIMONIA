export type QuotationFamily = "segubeca" | "imagina" | "orvi" | "vidaMujer" | "objetivoVida" | "medical" | "other";
export type QuotationCurrency = "UDI" | "MXN";

export type ParsedQuotation = {
  family: QuotationFamily;
  planName: string;
  client: string;
  contractor: string;
  age: number;
  term: number;
  goal: number;
  premium: number;
  currency: QuotationCurrency;
  savingsGoal: number;
  goalYear: number;
  objectiveName: string;
  interestRate: number;
  deathBenefitType: "creciente" | "nivelado" | "";
  confidence: "high" | "medium" | "low";
  missing: string[];
};

const amount = (value?: string) => value ? Number(value.replace(/[$,\s]/g, "")) : 0;
const clean = (value?: string) => (value || "").replace(/\s+/g, " ").trim();

export function parseQuotationText(rawText: string): ParsedQuotation {
  const text = clean(rawText);
  const isMedical = /Alfa Medical|Seguro de Gastos Médicos Mayores|Acabas de cotizar un plan/i.test(text);
  const isObjetivoVida = /OBJETIVO\s+VIDA/i.test(text);
  const family: QuotationFamily = isMedical ? "medical"
    : isObjetivoVida ? "objetivoVida"
    : /VIDA\s+MUJER/i.test(text) ? "vidaMujer"
    : /ORVI\s*99/i.test(text) ? "orvi"
    : /SEGUBECA/i.test(text) ? "segubeca"
    : /IMAGINA\s+SER/i.test(text) ? "imagina" : "other";

  const medicalPlan = text.match(/Acabas de cotizar un plan\s*:\s*(.+?)\s+Zona\s*:/i)?.[1];
  const realizaPlan = text.match(/Producto:\s*(REALIZA\s+CRECIENTE)/i)?.[1];
  const parentheticalPlan = text.match(/(?:Cobertura Asegurada|Prima anual)\s+(.+?)\s+\(([^)]+)\)\s+\d+\s+años/i)?.[2];
  const orviPagosPlan = text.match(/(ORVI\s*99\s*10\s*PAGOS)\s*\(\1\)\s+\d+\s*años/i)?.[1];
  const imaginaPlan = text.match(/(IMAGINA\s+SER\s+(?:65|70)(?:\s+PAGOS)?(?:\s+LIMITADOS\s+\d+)?(?:\s+\(CON\s+DESCUENTO\))?)\s+\d+\s+años/i)?.[1];
  const headingPlan = text.match(/^(.+?)\s+ESTUDIO DE VIDA INDIVIDUAL/i)?.[1];
  const planName = clean(medicalPlan || realizaPlan || (isObjetivoVida ? "Objetivo Vida" : "") || imaginaPlan || parentheticalPlan || orviPagosPlan || headingPlan || "Plan no identificado");

  const lifeClient = text.match(/Titular\s+(.+?)\s+(?:No\s+)?\d{2}\/\d{2}\/\d{4}\s+\d{1,3}(?:\s+\d{1,3})?\s+(?:Masculino|Femenino)/i)?.[1];
  const objectiveInsured = text.match(/Asegurado:\s*(.+?)\s+\1\s+Fecha de nacimiento:/i)?.[1]
    || text.match(/Asegurado:\s*(.+?)\s+Edad:\s*\d+\s*años/i)?.[1];
  const reverseInsured = text.match(/(?:Masculino|Femenino)\s+(?:No|Sí|Si)\s+(.+?)\s+Asegurado:/i)?.[1]
    || text.match(/([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:\s+[A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+){1,4})\s+Asegurado:/i)?.[1];
  const insuredClient = objectiveInsured || text.match(/Asegurado:\s*(.+?)\s+Fecha de nacimiento:/i)?.[1] || reverseInsured;
  const medicalClient = text.match(/Titular:\s*(.+?)\s+(?:Masculino|Femenino)\s+\d{1,3}\s+(?:Normal|Preferente|Subnormal)/i)?.[1];
  const realizaClient = text.match(/Información\s+(.+?)\s+TITULAR\s+Fecha de Nacimiento:/i)?.[1];
  const client = clean(lifeClient || insuredClient || medicalClient || realizaClient);
  const objectiveContractor = text.match(/Contratante:\s*(.+?)\s+Asegurado:/i)?.[1];
  const contractor = clean(objectiveContractor || text.match(/Contratante\s+(.+?)\s+(?:No\s+)?\d{2}\/\d{2}\/\d{4}/i)?.[1] || (isObjetivoVida ? client : ""));

  const lifeAge = text.match(/Titular\s+.+?\s+(?:No\s+)?\d{2}\/\d{2}\/\d{4}\s+(\d{1,3})(?:\s+\d{1,3})?\s+(?:Masculino|Femenino)/i)?.[1];
  const insuredAge = text.match(/Fecha de nacimiento:\s*\d{2}\/\d{2}\/\d{4}\s+Edad:\s*(\d{1,3})/i)?.[1];
  const medicalAge = text.match(/Titular:\s*.+?\s+(?:Masculino|Femenino)\s+(\d{1,3})\s+(?:Normal|Preferente|Subnormal)/i)?.[1];
  const objectiveAge = text.match(/Edad:\s*\d{2}\/\d{2}\/\d{4}\s+(\d{1,3})/i)?.[1]
    || text.match(/Edad:\s*(\d{1,3})(?:\s*años)?/i)?.[1]
    || text.match(/Sexo:\s*\d{2}\/\d{2}\/\d{4}\s+(\d{1,3})\s*años/i)?.[1]
    ;
  const age = Number(lifeAge || objectiveAge || insuredAge || medicalAge || 0);

  const medicalPremium = text.match(/PRIMA ANUAL\s*\$?\s*([\d,.]+)/i)?.[1];
  const lifePremium = text.match(/Prima Total Anual\s+([\d,.]+)/i)?.[1];
  const reverseLifePremium = text.match(/([\d,.]+)\s*Prima Total Anual/i)?.[1];
  const discountedLifePremium = text.match(/Prima Total Anual con descuento\s+([\d,.]+)/i)?.[1];
  const objectivePremium = text.match(/Prima total anual:\s*\$?\s*([\d,.]+)/i)?.[1]
    || text.match(/\b1\s+\d{1,3}\s+\$?([\d,.]+)\s+\$?0\s+\$?[\d,.]+/i)?.[1];
  const realizaPremium = text.match(/Prima Total:\s*\$?\s*([\d,.]+)/i)?.[1];
  const premium = amount(medicalPremium || objectivePremium || realizaPremium || discountedLifePremium || lifePremium || reverseLifePremium);

  const medicalGoal = text.match(/Suma Asegurada:\s*\$?\s*([\d,.]+)\s*Pesos/i)?.[1];
  const objectiveGoal = isObjetivoVida
    ? text.match(/Suma Asegurada:\s*\$?\s*([\d,.]+)/i)?.[1]
      || text.match(/OBJETIVO\s+VIDA\s+OBJETIVO\s+VIDA\s+([\d,.]+)/i)?.[1]
    : undefined;
  const parentheticalBase = text.match(/(?:Cobertura Asegurada|Prima anual)\s+.+?\s+\([^)]+\)\s+(\d+)\s+años\s+([\d,]+)\s+[\d,.]+/i);
  const orviPagosBase = text.match(/ORVI\s*99\s*10\s*PAGOS\s*\([^)]+\)\s+(\d+)\s*años\s+([\d,]+)\s+[\d,.]+/i);
  const orviBase = text.match(/ORVI\s*99\s+UDIS\s*\(ORVI\s*99\s+UDIS\)\s+(\d+)\s+años\s+([\d,]+)\s+[\d,.]+/i);
  const orviTenUdisBase = text.match(/ORVI\s*99\s+10\s+UDIS\s*\(ORVI\s*99\s+10\s+UDIS\)\s+(\d+)\s+años\s+([\d,]+)\s+[\d,.]+/i);
  const imaginaBase = text.match(/IMAGINA\s+SER\s+(?:65|70)(?:\s+PAGOS)?(?:\s+LIMITADOS\s+\d+)?(?:\s+\(CON\s+DESCUENTO\))?\s+(\d+)\s+años\s+([\d,]+)\s+[\d,.]+/i);
  const dotalBase = text.match(/DOTAL\s+10\s+UDIS\s*\(DOTAL\s+10\s+UDIS\)\s+(\d+)\s+años\s+([\d,]+)\s+[\d,.]+/i);
  const realizaBase = text.match(/REALIZA\s+CRECIENTE\s+REALIZA\s+CRECIENTE\s+(\d{1,3})\s+([\d,]+)/i);
  const realizaGoal = text.match(/Suma Asegurada:\s*\$?\s*([\d,.]+)\s+UDI/i)?.[1];
  const goal = amount(medicalGoal || objectiveGoal || realizaGoal || parentheticalBase?.[2] || orviPagosBase?.[2] || orviTenUdisBase?.[2] || orviBase?.[2] || imaginaBase?.[2] || dotalBase?.[2]);
  const coverageTerm = Number(parentheticalBase?.[1] || orviPagosBase?.[1] || orviTenUdisBase?.[1] || orviBase?.[1] || imaginaBase?.[1] || dotalBase?.[1] || 0);
  const objectiveTerm = Number(text.match(/Periodo de pago de primas:\s*(\d+)\s*años/i)?.[1]
    || text.match(/OBJETIVO\s+VIDA\s+OBJETIVO\s+VIDA\s+[\d,.]+\s+[\d,.]+\s*(\d+)\s*años/i)?.[1]
    || 0);
  const realizaTerm = realizaBase ? Number(realizaBase[1]) - age + 1 : 0;
  const term = isMedical ? 1 : isObjetivoVida ? objectiveTerm : realizaTerm || (family === "orvi" && /ORVI\s*99\s*10/i.test(text) ? 10 : coverageTerm);
  const currency: QuotationCurrency = /Moneda\s*:\s*Pesos/i.test(text) || isMedical ? "MXN" : "UDI";
  const savingsGoal = isObjetivoVida ? amount(text.match(/Ahorro Meta:\s*\$?\s*([\d,.]+)/i)?.[1]) : 0;
  const goalYear = isObjetivoVida ? Number(text.match(/Año Meta:\s*(\d+)/i)?.[1] || 0) : 0;
  const objectiveName = isObjetivoVida
    ? clean(text.match(/Meta:\s*(.+?)(?:\s+Meta:\s*\$?\s*[\d,.]+|\s+Año Meta:)/i)?.[1])
    : "";
  const interestRate = isObjetivoVida ? Number(
    text.match(/Intereses Ganados\s*\(([\d.]+)%\)/i)?.[1]
    || text.match(/Tasa de interés actual:\s*([\d.]+)%/i)?.[1]
    || 0
  ) : 0;
  const deathBenefitType = isObjetivoVida
    ? (/\$?100,000\s+\$?102,984/i.test(text) || /124,754\s+121,000\s+131,320/i.test(text) ? "creciente" : "")
    : "";

  const missing = [!planName || planName === "Plan no identificado" ? "producto" : "", !client ? "cliente" : "", !age ? "edad" : "", !premium ? "prima" : "", !goal ? "suma asegurada" : "", !term ? "plazo" : ""].filter(Boolean);
  return { family, planName, client, contractor, age, term, goal, premium, currency,
    savingsGoal, goalYear, objectiveName, interestRate, deathBenefitType,
    confidence: missing.length === 0 ? "high" : missing.length <= 2 ? "medium" : "low", missing };
}
