export type QuotationFamily = "segubeca" | "imagina" | "orvi" | "vidaMujer" | "medical" | "other";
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
  confidence: "high" | "medium" | "low";
  missing: string[];
};

const amount = (value?: string) => value ? Number(value.replace(/[$,\s]/g, "")) : 0;
const clean = (value?: string) => (value || "").replace(/\s+/g, " ").trim();

export function parseQuotationText(rawText: string): ParsedQuotation {
  const text = clean(rawText);
  const isMedical = /Alfa Medical|Seguro de Gastos Médicos Mayores|Acabas de cotizar un plan/i.test(text);
  const family: QuotationFamily = isMedical ? "medical"
    : /VIDA\s+MUJER/i.test(text) ? "vidaMujer"
    : /ORVI\s*99/i.test(text) ? "orvi"
    : /SEGUBECA/i.test(text) ? "segubeca"
    : /IMAGINA\s+SER/i.test(text) ? "imagina" : "other";

  const medicalPlan = text.match(/Acabas de cotizar un plan\s*:\s*(.+?)\s+Zona\s*:/i)?.[1];
  const parentheticalPlan = text.match(/(?:Cobertura Asegurada|Prima anual)\s+(.+?)\s+\(([^)]+)\)\s+\d+\s+años/i)?.[2];
  const imaginaPlan = text.match(/(IMAGINA\s+SER\s+65(?:\s+PAGOS)?(?:\s+LIMITADOS\s+\d+)?)\s+\d+\s+años/i)?.[1];
  const headingPlan = text.match(/^(.+?)\s+ESTUDIO DE VIDA INDIVIDUAL/i)?.[1];
  const planName = clean(medicalPlan || parentheticalPlan || imaginaPlan || headingPlan || "Plan no identificado");

  const lifeClient = text.match(/Titular\s+(.+?)\s+(?:No\s+)?\d{2}\/\d{2}\/\d{4}\s+\d{1,3}(?:\s+\d{1,3})?\s+(?:Masculino|Femenino)/i)?.[1];
  const insuredClient = text.match(/Asegurado:\s*(.+?)\s+Fecha de nacimiento:/i)?.[1];
  const medicalClient = text.match(/Titular:\s*(.+?)\s+(?:Masculino|Femenino)\s+\d{1,3}\s+(?:Normal|Preferente|Subnormal)/i)?.[1];
  const client = clean(lifeClient || insuredClient || medicalClient);
  const contractor = clean(text.match(/Contratante\s+(.+?)\s+(?:No\s+)?\d{2}\/\d{2}\/\d{4}/i)?.[1]);

  const lifeAge = text.match(/Titular\s+.+?\s+(?:No\s+)?\d{2}\/\d{2}\/\d{4}\s+(\d{1,3})(?:\s+\d{1,3})?\s+(?:Masculino|Femenino)/i)?.[1];
  const insuredAge = text.match(/Fecha de nacimiento:\s*\d{2}\/\d{2}\/\d{4}\s+Edad:\s*(\d{1,3})/i)?.[1];
  const medicalAge = text.match(/Titular:\s*.+?\s+(?:Masculino|Femenino)\s+(\d{1,3})\s+(?:Normal|Preferente|Subnormal)/i)?.[1];
  const age = Number(lifeAge || insuredAge || medicalAge || 0);

  const medicalPremium = text.match(/PRIMA ANUAL\s*\$?\s*([\d,.]+)/i)?.[1];
  const lifePremium = text.match(/Prima Total Anual\s+([\d,.]+)/i)?.[1];
  const premium = amount(medicalPremium || lifePremium);

  const medicalGoal = text.match(/Suma Asegurada:\s*\$?\s*([\d,.]+)\s*Pesos/i)?.[1];
  const parentheticalBase = text.match(/(?:Cobertura Asegurada|Prima anual)\s+.+?\s+\([^)]+\)\s+(\d+)\s+años\s+([\d,]+)\s+[\d,.]+/i);
  const imaginaBase = text.match(/IMAGINA\s+SER\s+65(?:\s+PAGOS)?(?:\s+LIMITADOS\s+\d+)?\s+(\d+)\s+años\s+([\d,]+)\s+[\d,.]+/i);
  const goal = amount(medicalGoal || parentheticalBase?.[2] || imaginaBase?.[2]);
  const coverageTerm = Number(parentheticalBase?.[1] || imaginaBase?.[1] || 0);
  const term = isMedical ? 1 : family === "orvi" && /ORVI\s*99\s*10/i.test(text) ? 10 : coverageTerm;
  const currency: QuotationCurrency = /Moneda\s*:\s*Pesos/i.test(text) || isMedical ? "MXN" : "UDI";

  const missing = [!planName || planName === "Plan no identificado" ? "producto" : "", !client ? "cliente" : "", !age ? "edad" : "", !premium ? "prima" : "", !goal ? "suma asegurada" : "", !term ? "plazo" : ""].filter(Boolean);
  return { family, planName, client, contractor, age, term, goal, premium, currency,
    confidence: missing.length === 0 ? "high" : missing.length <= 2 ? "medium" : "low", missing };
}
