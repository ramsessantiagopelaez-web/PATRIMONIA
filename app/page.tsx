"use client";

import { useMemo, useState } from "react";
import { parseQuotationText, type QuotationCurrency, type QuotationFamily } from "../lib/quotationParser";

type Product = QuotationFamily;

const productCopy = {
  segubeca: {
    name: "Segubeca 18",
    purpose: "Protección y formación de capital para la educación",
    goalLabel: "Meta educativa",
    term: 12,
    code: "SGB",
  },
  imagina: {
    name: "Imagina Ser 65",
    purpose: "Protección patrimonial y construcción de fondo para el retiro",
    goalLabel: "Protección base",
    term: 13,
    code: "IMS",
  },
  orvi: {
    name: "ORVI 99 10 UDIS",
    purpose: "Protección vitalicia y formación de valor en efectivo",
    goalLabel: "Protección base",
    term: 10,
    code: "ORV",
  },
  vidaMujer: {
    name: "Vida Mujer",
    purpose: "Protección integral para la mujer y beneficio de supervivencia",
    goalLabel: "Suma asegurada básica",
    term: 20,
    code: "VMJ",
  },
  objetivoVida: {
    name: "Objetivo Vida",
    purpose: "Protección vitalicia y fondo flexible para alcanzar metas personales",
    goalLabel: "Suma asegurada",
    term: 42,
    code: "OBV",
  },
  medical: {
    name: "Alfa Medical",
    purpose: "Protección financiera ante accidentes y enfermedades",
    goalLabel: "Suma asegurada",
    term: 1,
    code: "MED",
  },
  other: {
    name: "Plan detectado",
    purpose: "Análisis patrimonial de la cotización cargada",
    goalLabel: "Suma asegurada",
    term: 1,
    code: "GEN",
  },
};

const money = (value: number) =>
  new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(value || 0);

export default function Home() {
  const [product, setProduct] = useState<Product>("segubeca");
  const [fileName, setFileName] = useState("");
  const [client, setClient] = useState("Rafael Tiempo Jiménez");
  const [contractor, setContractor] = useState("Sócrates Miguel Tiempo Calderón");
  const [goal, setGoal] = useState(50000);
  const [premium, setPremium] = useState(4987.32);
  const [udi, setUdi] = useState(8.799586);
  const [inflation, setInflation] = useState(4.5);
  const [age, setAge] = useState(6);
  const [ready, setReady] = useState(false);
  const [reading, setReading] = useState(false);
  const [detected, setDetected] = useState("");
  const [planName, setPlanName] = useState("");
  const [term, setTerm] = useState(12);
  const [currency, setCurrency] = useState<QuotationCurrency>("UDI");
  const [savingsGoal, setSavingsGoal] = useState(0);
  const [goalYear, setGoalYear] = useState(0);
  const [objectiveName, setObjectiveName] = useState("");
  const [interestRate, setInterestRate] = useState(0);
  const [deathBenefitType, setDeathBenefitType] = useState<"creciente" | "nivelado" | "">("");

  const baseCopy = productCopy[product];
  const copy = { ...baseCopy, name: planName || baseCopy.name, term: term || baseCopy.term };
  const conversion = currency === "UDI" ? udi : 1;
  const initialPremium = premium * conversion;
  const initialGoal = goal * conversion;
  const projectedGoal = useMemo(
    () => goal * conversion * Math.pow(1 + inflation / 100, copy.term),
    [goal, conversion, inflation, copy.term],
  );
  const limitedPaymentYears = Number(planName.match(/PAGOS(?:\s+LIMITADOS)?\s+(10|15|20)\b/i)?.[1] || 0);
  const totalClientInvestment = useMemo(
    () => limitedPaymentYears
      ? Array.from({ length: limitedPaymentYears }, (_, year) =>
          premium * conversion * Math.pow(1 + inflation / 100, year)
        ).reduce((sum, value) => sum + value, 0)
      : 0,
    [limitedPaymentYears, premium, conversion, inflation],
  );
  const reportId = `PTR-${copy.code}-2026-${String(goal).slice(0, 5)}`;
  const supportedSegubeca = goal === 30000 || goal === 50000;
  const exactImaginaTemplate = !fileName && product === "imagina" && client === "Patricia Ayala Méndez" && goal === 113498;
  const exactSegubecaTemplate = !fileName && product === "segubeca" && client === "Rafael Tiempo Jiménez" && supportedSegubeca;
  const exactObjetivoVidaTemplate = product === "objetivoVida" && client === "Nanci Moreira Ramos" && goal === 100000 && premium === 5880;
  const exactObjetivoVidaMaragaritoTemplate = product === "objetivoVida" && client.toUpperCase() === "MARAGARITO OROPEZA" && goal === 100000 && premium === 55310;
  const exactObjetivoVidaMaragarito380Template = product === "objetivoVida" && client.toUpperCase() === "MARAGARITO OROPEZA" && goal === 380000 && premium === 115995;
  const exactOrviNanciTemplate = product === "orvi" && client === "Nanci Moreira Ramos" && goal === 60000 && Math.abs(premium - 4160.29) < 0.01;
  const exactOrviMatildeTemplate = product === "orvi" && client === "Matilde Torres" && goal === 226000 && Math.abs(premium - 7571.57) < 0.01;
  const exactOrviMaragaritoTemplate = product === "orvi" && client.toUpperCase() === "MARAGARITO OROPEZA" && goal === 380000 && Math.abs(premium - 30890.02) < 0.01;
  const exactImaginaMarioTemplate = product === "imagina" && client === "Mario Roldan" && goal === 227463 && premium === 24574;
  const exactImaginaMarioPprTemplate = product === "imagina" && client === "Mario Roldan" && goal === 201000 && premium === 21715;
  const exactImaginaMario201Template = exactImaginaMarioPprTemplate && /Solucionline_20260730_17_22\.PDF/i.test(fileName);
  const exactImaginaAnaTemplate = product === "imagina" && client === "Ana Belen Venegas" && goal === 115000 && premium === 8438;
  const exactImaginaJerryTemplate = product === "imagina" && client.toUpperCase() === "JERRY OROPEZA" && goal === 779000 && premium === 56359;
  const exactImaginaMaycolTemplate = product === "imagina" && client.toUpperCase() === "MAYCOL OROPEZA" && goal === 779999 && premium === 53115;
  const exactImaginaZurielTemplate = product === "imagina" && client.toUpperCase() === "ZURIEL OROPEZA" && goal === 940000 && premium === 56701;
  const exactImaginaDianaTemplate = product === "imagina" && client.toUpperCase() === "DIANA SANCHEZ" && goal === 174100 && premium === 11372;
  const exactImaginaDiana350Template = product === "imagina" && client.toUpperCase() === "DIANA SANCHEZ" && goal === 350000 && premium === 22862;
  const exactImaginaMaragaritoTemplate = product === "imagina" && client.toUpperCase() === "MARAGARITO OROPEZA" && goal === 389999 && premium === 41387;
  const exactImaginaMaIsabelTemplate = product === "imagina" && client.toUpperCase() === "MA. ISABEL BLAS ROSAS" && goal === 150000 && premium === 20441;
  const exactImaginaJoelTemplate = product === "imagina" && client === "Joel Diaz" && goal === 150000 && premium === 16205;
  const exactImaginaJoelBaseTemplate = product === "imagina" && client === "Joel Diaz" && goal === 150000 && premium === 12799;
  const exactOrviJoelTemplate = product === "orvi" && client === "Joel Diaz" && goal === 113721 && Math.abs(premium - 8226.91) < 0.01;
  const exactOrviDominicTemplate = product === "orvi" && client.toUpperCase() === "DOMINIC NIETO" && goal === 90000 && Math.abs(premium - 2091.77) < 0.01;
  const exactDotalMarioTemplate = product === "other" && /DOTAL 10 UDIS/i.test(planName) && client === "Mario Roldan" && goal === 311262 && Math.abs(premium - 32283.89) < 0.01;
  const exactRealizaMarioTemplate = product === "other" && /REALIZA CRECIENTE/i.test(planName) && client.toUpperCase() === "MARIO ROLDAN" && goal === 850000 && premium === 33704;
  const exactDotalDianaTemplate = product === "other" && /DOTAL 10 UDIS/i.test(planName) && client.toUpperCase() === "DIANA SANCHEZ" && goal === 112600 && Math.abs(premium - 11485.96) < 0.01;
  const exactStarDotalJoelTemplate = product === "other" && /STAR DOTAL A 10 AÑOS/i.test(planName) && client === "Joel Diaz" && goal === 95000 && Math.abs(premium - 10245.85) < 0.01;
  const reportUrl = exactOrviJoelTemplate
    ? "/deliverables/Patrimonia_Report_ORVI_99_10_UDIS_Joel_Diaz.pdf"
    : exactOrviDominicTemplate
    ? "/deliverables/Patrimonia_Report_ORVI_99_10_UDIS_Dominic_Nieto.pdf"
    : exactImaginaZurielTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_65_Zuriel_Oropeza.pdf"
    : exactImaginaMaycolTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_65_Maycol_Oropeza.pdf"
    : exactImaginaJerryTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_65_Jerry_Oropeza.pdf"
    : exactRealizaMarioTemplate
    ? "/deliverables/Patrimonia_Report_Realiza_Creciente_Mario_Roldan.pdf"
    : exactOrviMaragaritoTemplate
    ? "/deliverables/Patrimonia_Report_ORVI_99_10_UDIS_Maragarito_Oropeza.pdf"
    : exactDotalDianaTemplate
    ? "/deliverables/Patrimonia_Report_Dotal_10_UDIS_Diana_Sanchez.pdf"
    : exactImaginaDianaTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_65_Diana_Sanchez.pdf"
    : exactImaginaDiana350Template
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_65_Diana_Sanchez_350000.pdf"
    : exactImaginaMaragaritoTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_65_Maragarito_Oropeza.pdf"
    : exactImaginaMaIsabelTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_70_Ma_Isabel_Blas_Rosas.pdf"
    : exactImaginaJoelBaseTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_70_Base_Joel_Diaz.pdf"
    : exactStarDotalJoelTemplate
    ? "/deliverables/Patrimonia_Report_Star_Dotal_10_Joel_Diaz.pdf"
    : exactImaginaMario201Template
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_70_Mario_Roldan_201000.pdf"
    : exactImaginaMarioPprTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_70_PPR_Mario_Roldan_201000.pdf"
    : exactImaginaJoelTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_70_Joel_Diaz.pdf"
    : exactOrviMatildeTemplate
    ? "/deliverables/Patrimonia_Report_ORVI_99_Matilde_Torres.pdf"
    : exactImaginaAnaTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_65_Ana_Belen_Venegas.pdf"
    : exactDotalMarioTemplate
    ? "/deliverables/Patrimonia_Report_Dotal_10_UDIS_Mario_Roldan.pdf"
    : exactImaginaMarioTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser_70_Mario_Roldan.pdf"
    : exactOrviNanciTemplate
    ? "/deliverables/Patrimonia_Report_ORVI_Nanci_Moreira.pdf"
    : exactObjetivoVidaTemplate
    ? "/deliverables/Patrimonia_Report_Objetivo_Vida_Nanci_Moreira.pdf"
    : exactObjetivoVidaMaragaritoTemplate
    ? "/deliverables/Patrimonia_Report_Objetivo_Vida_Maragarito_Oropeza.pdf"
    : exactObjetivoVidaMaragarito380Template
    ? "/deliverables/Patrimonia_Report_Objetivo_Vida_Maragarito_Oropeza_380000.pdf"
    : exactImaginaTemplate
    ? "/deliverables/Patrimonia_Report_Imagina_Ser.pdf"
    : exactSegubecaTemplate ? `/deliverables/Patrimonia_Report_Segubeca_${goal}_UDI.pdf` : "";
  const advisorUrl = exactOrviJoelTemplate
    ? "/deliverables/Advisor_Notes_ORVI_99_10_UDIS_Joel_Diaz.pdf"
    : exactOrviDominicTemplate
    ? "/deliverables/Advisor_Notes_ORVI_99_10_UDIS_Dominic_Nieto.pdf"
    : exactImaginaZurielTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_65_Zuriel_Oropeza.pdf"
    : exactImaginaMaycolTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_65_Maycol_Oropeza.pdf"
    : exactImaginaJerryTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_65_Jerry_Oropeza.pdf"
    : exactRealizaMarioTemplate
    ? "/deliverables/Advisor_Notes_Realiza_Creciente_Mario_Roldan.pdf"
    : exactOrviMaragaritoTemplate
    ? "/deliverables/Advisor_Notes_ORVI_99_10_UDIS_Maragarito_Oropeza.pdf"
    : exactDotalDianaTemplate
    ? "/deliverables/Advisor_Notes_Dotal_10_UDIS_Diana_Sanchez.pdf"
    : exactImaginaDianaTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_65_Diana_Sanchez.pdf"
    : exactImaginaDiana350Template
    ? "/deliverables/Advisor_Notes_Imagina_Ser_65_Diana_Sanchez_350000.pdf"
    : exactImaginaMaragaritoTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_65_Maragarito_Oropeza.pdf"
    : exactImaginaMaIsabelTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_70_Ma_Isabel_Blas_Rosas.pdf"
    : exactImaginaJoelBaseTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_70_Base_Joel_Diaz.pdf"
    : exactStarDotalJoelTemplate
    ? "/deliverables/Advisor_Notes_Star_Dotal_10_Joel_Diaz.pdf"
    : exactImaginaMario201Template
    ? "/deliverables/Advisor_Notes_Imagina_Ser_70_Mario_Roldan_201000.pdf"
    : exactImaginaMarioPprTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_70_PPR_Mario_Roldan_201000.pdf"
    : exactImaginaJoelTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_70_Joel_Diaz.pdf"
    : exactOrviMatildeTemplate
    ? "/deliverables/Advisor_Notes_ORVI_99_Matilde_Torres.pdf"
    : exactImaginaAnaTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_65_Ana_Belen_Venegas.pdf"
    : exactDotalMarioTemplate
    ? "/deliverables/Advisor_Notes_Dotal_10_UDIS_Mario_Roldan.pdf"
    : exactImaginaMarioTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser_70_Mario_Roldan.pdf"
    : exactOrviNanciTemplate
    ? "/deliverables/Advisor_Notes_ORVI_Nanci_Moreira.pdf"
    : exactObjetivoVidaTemplate
    ? "/deliverables/Advisor_Notes_Objetivo_Vida_Nanci_Moreira.pdf"
    : exactObjetivoVidaMaragaritoTemplate
    ? "/deliverables/Advisor_Notes_Objetivo_Vida_Maragarito_Oropeza.pdf"
    : exactObjetivoVidaMaragarito380Template
    ? "/deliverables/Advisor_Notes_Objetivo_Vida_Maragarito_Oropeza_380000.pdf"
    : exactImaginaTemplate
    ? "/deliverables/Advisor_Notes_Imagina_Ser.pdf"
    : exactSegubecaTemplate ? `/deliverables/Advisor_Notes_Segubeca_${goal}_UDI.pdf` : "";
  const combinedMarioUrl = exactImaginaMarioTemplate || exactDotalMarioTemplate
    ? "/deliverables/Propuesta_Patrimonial_Integral_Mario_Roldan.pdf"
    : "";

  async function readQuotation(file?: File) {
    if (!file) return;
    setFileName(file.name); setReady(false); setReading(true); setDetected("");
    try {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs", import.meta.url).toString();
      const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
      let text = "";
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const content = await (await pdf.getPage(pageNumber)).getTextContent();
        text += " " + content.items.map((item) => "str" in item ? item.str : "").join(" ");
      }
      const parsed = parseQuotationText(text);
      setProduct(parsed.family); setPlanName(parsed.planName); setTerm(parsed.term || 1); setCurrency(parsed.currency);
      setClient(parsed.client); setContractor(parsed.contractor); setAge(parsed.age); setPremium(parsed.premium); setGoal(parsed.goal);
      setSavingsGoal(parsed.savingsGoal); setGoalYear(parsed.goalYear); setObjectiveName(parsed.objectiveName);
      setInterestRate(parsed.interestRate); setDeathBenefitType(parsed.deathBenefitType);
      setDetected(parsed.missing.length ? `${parsed.planName} · Revisa: ${parsed.missing.join(", ")}` : `${parsed.planName} · ${pdf.numPages} páginas · extracción completa`);
    } catch {
      setDetected("No fue posible leer todos los campos. Revisa los datos manualmente antes de generar.");
    } finally { setReading(false); }
  }

  async function generatePdf(kind: "report" | "advisor") {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "pt", format: "letter" });
    const navy = "#071827", blue = "#138FC1", muted = "#536D80";
    doc.setFillColor(navy); doc.rect(0, 0, 612, kind === "report" ? 160 : 92, "F");
    doc.setFillColor(blue); doc.rect(0, 0, 10, 792, "F"); doc.setTextColor("#FFFFFF");
    doc.setFont("helvetica", "bold"); doc.setFontSize(kind === "report" ? 22 : 18); doc.text(kind === "report" ? "PATRIMONIA REPORT" : "ADVISOR NOTES", 42, kind === "report" ? 72 : 58);
    doc.setFontSize(10); doc.setFont("helvetica", "normal"); doc.text("SOSC | Patrimonia · Santiago Consultores", 42, kind === "report" ? 96 : 76);
    doc.setTextColor(navy); doc.setFont("helvetica", "bold"); doc.setFontSize(18); doc.text(client || "Cliente", 42, 205);
    doc.setFontSize(11); doc.setFont("helvetica", "normal"); doc.setTextColor(muted); doc.text(`${copy.name} · Edad ${age} · Horizonte ${copy.term} años`, 42, 226);
    const objectiveLines = [
      ["Aportación objetivo anual", `${premium.toLocaleString("es-MX")} UDI · ${money(initialPremium)}`],
      ["Protección por fallecimiento", `${goal.toLocaleString("es-MX")} UDI · ${money(initialGoal)}`],
      ["Meta programada", `${objectiveName || "Meta personal"} · ${savingsGoal.toLocaleString("es-MX")} UDI en el año ${goalYear || "por confirmar"}`],
      ["Estructura", `Beneficio ${deathBenefitType || "por confirmar"}${interestRate ? ` · tasa ilustrativa ${interestRate.toFixed(2)}% no garantizada` : ""}`],
    ];
    const limitedInvestmentLine = limitedPaymentYears ? [[
      "Inversión total del cliente",
      currency === "UDI"
        ? `${(premium * limitedPaymentYears).toLocaleString("es-MX")} UDI · ${money(totalClientInvestment)} en ${limitedPaymentYears} aportaciones proyectadas`
        : `${money(premium * limitedPaymentYears)} en ${limitedPaymentYears} aportaciones`,
    ]] : [];
    const lines = kind === "report" ? (product === "objetivoVida" ? objectiveLines : [
      ["Prima anual", currency === "UDI" ? `${premium.toLocaleString("es-MX")} UDI · ${money(initialPremium)}` : money(premium)],
      ...limitedInvestmentLine,
      [copy.goalLabel, currency === "UDI" ? `${goal.toLocaleString("es-MX")} UDI · ${money(initialGoal)}` : money(goal)],
      ["Valor proyectado", `${money(projectedGoal)} con inflación ilustrativa de ${inflation.toFixed(1)}%`],
      ["Lectura", copy.purpose],
    ]) : [
      ["Enfoque", "Presentar primero la necesidad patrimonial, después protección, aportación y cierre."],
      ["Datos clave", product === "objetivoVida" ? `Aportación ${premium.toLocaleString("es-MX")} UDI; protección ${goal.toLocaleString("es-MX")} UDI; meta ${objectiveName || "personal"} en año ${goalYear || "por confirmar"}.` : `Prima ${currency === "UDI" ? premium.toLocaleString("es-MX") + " UDI" : money(premium)}; protección ${currency === "UDI" ? goal.toLocaleString("es-MX") + " UDI" : money(goal)}; plazo ${copy.term} años.`],
      ["Validación", "Confirmar coberturas, renovaciones, exclusiones y valores garantizados contra la cotización oficial."],
      ["Cierre", "¿Le hace sentido confirmar una aportación sostenible y avanzar con la solicitud?"],
    ];
    let y = 280; for (const [label, value] of lines) { doc.setTextColor(navy); doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.text(label.toUpperCase(), 42, y); doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(muted); const wrapped = doc.splitTextToSize(value, 500); doc.text(wrapped, 42, y + 18); y += 70; }
    doc.setDrawColor("#DCE5EC"); doc.line(42, 744, 570, 744); doc.setFontSize(7); doc.text(`${currency === "UDI" ? `UDI ${udi.toFixed(6)} · ` : "Valores expresados en MXN · "}Supuesto de inflación ${inflation.toFixed(1)}% · Validación humana requerida`, 42, 763);
    doc.save(`${kind === "report" ? "Patrimonia_Report" : "Advisor_Notes"}_${client.replace(/\s+/g,"_") || copy.code}.pdf`);
  }

  function changeProduct(next: Product) {
    setProduct(next);
    setPlanName(""); setCurrency(next === "medical" ? "MXN" : "UDI"); setTerm(productCopy[next].term);
    setReady(false);
    setSavingsGoal(0); setGoalYear(0); setObjectiveName(""); setInterestRate(0); setDeathBenefitType("");
    if (next === "segubeca") {
      setClient("Rafael Tiempo Jiménez");
      setContractor("Sócrates Miguel Tiempo Calderón");
      setGoal(50000);
      setPremium(4987.32);
      setAge(6);
    } else if (next === "imagina") {
      setClient("Patricia Ayala Méndez");
      setContractor("");
      setGoal(113498);
      setPremium(11238);
      setAge(52);
    } else if (next === "orvi") {
      setClient(""); setContractor(""); setGoal(572487); setPremium(21093.70); setAge(30);
    } else if (next === "vidaMujer") {
      setClient(""); setContractor(""); setGoal(45000); setPremium(3446.88); setAge(42);
    } else if (next === "objetivoVida") {
      setClient("Nanci Moreira Ramos"); setContractor("Nanci Moreira Ramos"); setGoal(100000); setPremium(5880); setAge(58);
      setSavingsGoal(1000); setGoalYear(10); setObjectiveName("Retiro"); setInterestRate(3.46); setDeathBenefitType("creciente");
    } else {
      setClient(""); setContractor(""); setGoal(0); setPremium(0); setAge(0);
    }
  }

  return (
    <main>
      <header className="topbar">
        <div className="brand">
          <img src="/santiago-consultores-logo.jpg" alt="Santiago Consultores" />
          <div>
            <strong>SOSC | Patrimonia</strong>
            <span>Intelligent Wealth Analysis</span>
          </div>
        </div>
        <div className="status"><i /> Patrimonia v1.0 · Entorno de asesores</div>
      </header>

      <section className="hero">
        <div>
          <span className="eyebrow">Generador de propuestas patrimoniales</span>
          <h1>Patrimonia Intelligence</h1>
          <p className="hero-subtitle">Motor de análisis y diseño patrimonial</p>
          <p>Carga la ilustración de SoluciónLine, valida la información y genera análisis patrimoniales con identidad Santiago Consultores.</p>
        </div>
        <div className="hero-metric">
          <small>Escenario vigente</small>
          <strong>UDI {money(udi)}</strong>
          <span>Inflación proyectada {inflation.toFixed(1)}% anual</span>
        </div>
      </section>

      <section className="workspace">
        <aside className="steps">
          <h2>Nuevo análisis</h2>
          {["Cotización", "Validación", "Escenario", "Entregable"].map((step, index) => (
            <div className={`step ${ready || index === 0 ? "active" : ""}`} key={step}>
              <span>{index + 1}</span><div><strong>{step}</strong><small>{index === 0 ? "Fuente oficial" : index === 1 ? "Datos del caso" : index === 2 ? "UDI e inflación" : "PDF ejecutivo"}</small></div>
            </div>
          ))}
          <div className="privacy"><strong>Información protegida</strong><p>La cotización se usa únicamente para preparar el análisis del cliente.</p></div>
        </aside>

        <div className="panel">
          <div className="panel-heading"><div><span className="eyebrow">Paso 1 de 4</span><h2>Prepara el caso</h2></div><span className="confidence">Validación humana requerida</span></div>

          <label className={`dropzone ${fileName ? "uploaded" : ""}`}>
            <input type="file" accept="application/pdf" onChange={(e) => readQuotation(e.target.files?.[0])} />
            <span className="upload-icon">↑</span>
            <div><strong>{reading ? "Leyendo cotización…" : fileName || "Carga la cotización de SoluciónLine"}</strong><small>{detected || (fileName ? "Archivo listo para validación" : "PDF · máximo 20 MB")}</small></div>
            <b>{fileName ? "Cambiar" : "Seleccionar"}</b>
          </label>

          <div className="section-label">Producto detectado o seleccionado</div>
          <div className="product-switch four">
            <button className={product === "segubeca" ? "selected" : ""} onClick={() => changeProduct("segubeca")}><span>EDU</span><div><strong>Segubeca 18</strong><small>Educación</small></div></button>
            <button className={product === "imagina" ? "selected" : ""} onClick={() => changeProduct("imagina")}><span>65</span><div><strong>Imagina Ser 65</strong><small>Retiro</small></div></button>
            <button className={product === "orvi" ? "selected" : ""} onClick={() => changeProduct("orvi")}><span>99</span><div><strong>ORVI 99 10</strong><small>Vida y ahorro</small></div></button>
            <button className={product === "vidaMujer" ? "selected" : ""} onClick={() => changeProduct("vidaMujer")}><span>VM</span><div><strong>Vida Mujer</strong><small>Protección integral</small></div></button>
            <button className={product === "objetivoVida" ? "selected" : ""} onClick={() => changeProduct("objetivoVida")}><span>OV</span><div><strong>Objetivo Vida</strong><small>Metas flexibles</small></div></button>
            <button className={product === "medical" ? "selected" : ""} onClick={() => changeProduct("medical")}><span>AM</span><div><strong>Alfa Medical</strong><small>Gastos médicos</small></div></button>
          </div>

          <div className="form-grid">
            <label>Cliente asegurado<input value={client} onChange={(e) => setClient(e.target.value)} /></label>
            <label>Contratante<input value={contractor} onChange={(e) => setContractor(e.target.value)} placeholder="No aplica" /></label>
            <label>Edad inicial<input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} /></label>
            <label>Plazo proyectado<input type="number" value={copy.term} readOnly /><em>años</em></label>
            <label>{copy.goalLabel} en {currency}<input type="number" value={goal} onChange={(e) => setGoal(Number(e.target.value))} /></label>
            <label>Prima total anual en {currency}<input type="number" step="0.01" value={premium} onChange={(e) => setPremium(Number(e.target.value))} /></label>
            <label>Valor actual de la UDI<input type="number" step="0.000001" value={udi} disabled={currency === "MXN"} onChange={(e) => setUdi(Number(e.target.value))} /></label>
            <label>Inflación anual<input type="number" step="0.1" value={inflation} onChange={(e) => setInflation(Number(e.target.value))} /><em>%</em></label>
            {product === "objetivoVida" && <label>Meta seleccionada<input value={objectiveName} onChange={(e) => setObjectiveName(e.target.value)} placeholder="Retiro, casa, negocio…" /></label>}
            {product === "objetivoVida" && <label>Año de la meta<input type="number" value={goalYear} onChange={(e) => setGoalYear(Number(e.target.value))} /><em>año póliza</em></label>}
            {product === "objetivoVida" && <label>Ahorro meta en {currency}<input type="number" value={savingsGoal} onChange={(e) => setSavingsGoal(Number(e.target.value))} /></label>}
            {product === "objetivoVida" && <label>Beneficio por fallecimiento<select value={deathBenefitType} onChange={(e) => setDeathBenefitType(e.target.value as "creciente" | "nivelado" | "")}><option value="">Por confirmar</option><option value="creciente">Creciente: suma asegurada + fondo</option><option value="nivelado">Nivelado: incluye el fondo</option></select></label>}
          </div>

          <div className="action-row">
            <p><strong>Antes de generar:</strong> confirma los valores contra la cotización oficial.</p>
            <button className="primary" onClick={() => setReady(true)}>Validar y preparar reporte →</button>
          </div>
        </div>

        <aside className="summary-card">
          <span className="eyebrow">Vista previa</span>
          <h3>{copy.name}</h3><p>{copy.purpose}</p>
          <div className="client-chip"><small>Preparado para</small><strong>{client || "Nombre del cliente"}</strong><span>{age} años · {copy.term} años de horizonte</span></div>
          <dl>
            <div><dt>Aportación inicial</dt><dd>{money(initialPremium)}</dd></div>
            <div><dt>{copy.goalLabel} inicial</dt><dd>{money(initialGoal)}</dd></div>
            <div><dt>{product === "objetivoVida" ? "Meta programada" : "Valor proyectado"}</dt><dd>{product === "objetivoVida" ? `${savingsGoal.toLocaleString("es-MX")} ${currency} · año ${goalYear || "—"}` : money(projectedGoal)}</dd></div>
            <div><dt>Inflación</dt><dd>{inflation.toFixed(1)}%</dd></div>
          </dl>
          <div className="report-code"><small>Identificador</small><strong>{reportId}</strong></div>
          {ready && reportUrl ? <div className="deliverables">
            <a className="download" href={reportUrl} download>Descargar Patrimonia Report</a>
            <a className="download advisor" href={advisorUrl} download>Descargar Advisor Notes</a>
            {combinedMarioUrl && <a className="download" href={combinedMarioUrl} download>Propuesta integral: ambos planes</a>}
          </div> : ready ? <div className="deliverables"><button className="download" onClick={() => generatePdf("report")}>Descargar Patrimonia Report</button><button className="download advisor" onClick={() => generatePdf("advisor")}>Descargar Advisor Notes</button></div> : <div className="pending">Completa la validación para habilitar los dos entregables</div>}
        </aside>
      </section>

      <section className={`report-preview ${ready ? "visible" : ""}`}>
        <div><span className="eyebrow">Paquete preparado</span><h2>Patrimonia Report + Advisor Notes</h2><p>Dos PDF independientes: propuesta para el cliente y guía privada para el asesor.</p></div>
        <div className="report-kpis"><article><small>Aportación anual</small><strong>{money(initialPremium)}</strong></article><article><small>{copy.goalLabel}</small><strong>{product === "objetivoVida" ? money(initialGoal) : money(projectedGoal)}</strong></article><article><small>{product === "objetivoVida" ? "Meta" : "Horizonte"}</small><strong>{product === "objetivoVida" ? `Año ${goalYear || "—"}` : `${copy.term} años`}</strong></article></div>
      </section>
    </main>
  );
}
