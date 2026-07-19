"use client";

import { useMemo, useState } from "react";

type Product = "segubeca" | "imagina" | "orvi" | "vidaMujer";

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

  const copy = productCopy[product];
  const initialPremium = premium * udi;
  const initialGoal = goal * udi;
  const projectedGoal = useMemo(
    () => goal * udi * Math.pow(1 + inflation / 100, copy.term),
    [goal, udi, inflation, copy.term],
  );
  const reportId = `PTR-${copy.code}-2026-${String(goal).slice(0, 5)}`;
  const supportedSegubeca = goal === 30000 || goal === 50000;
  const reportUrl = product === "imagina"
    ? "/deliverables/Patrimonia_Report_Imagina_Ser.pdf"
    : product === "segubeca" && supportedSegubeca ? `/deliverables/Patrimonia_Report_Segubeca_${goal}_UDI.pdf` : "";
  const advisorUrl = product === "imagina"
    ? "/deliverables/Advisor_Notes_Imagina_Ser.pdf"
    : product === "segubeca" && supportedSegubeca ? `/deliverables/Advisor_Notes_Segubeca_${goal}_UDI.pdf` : "";

  function numberAfter(text: string, pattern: RegExp) {
    const match = text.match(pattern);
    return match ? Number(match[1].replace(/,/g, "")) : 0;
  }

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
      const normalized = text.replace(/\s+/g, " ");
      const next: Product = /VIDA\s+MUJER/i.test(normalized) ? "vidaMujer" : /ORVI\s*99/i.test(normalized) ? "orvi" : /SEGUBECA/i.test(normalized) ? "segubeca" : /IMAGINA/i.test(normalized) ? "imagina" : product;
      const holder = normalized.match(/Titular\s+(.+?)\s+\d{2}\/\d{2}\/\d{4}\s+\d{1,3}\s+(?:Masculino|Femenino)/i);
      const holderAge = normalized.match(/Titular\s+.+?\s+\d{2}\/\d{2}\/\d{4}\s+(\d{1,3})\s+(?:Masculino|Femenino)/i);
      const totalPremium = numberAfter(normalized, /Prima Total Anual\s+([\d,.]+)/i);
      const base = next === "vidaMujer" ? numberAfter(normalized, /VIDA MUJER \(VIDA MUJER\)\s+\d+ años\s+([\d,]+)/i) : next === "orvi" ? numberAfter(normalized, /ORVI 99 10 UDIS \(ORVI 99 10 UDIS\)\s+\d+ años\s+([\d,]+)/i) : 0;
      setProduct(next); if (holder) setClient(holder[1].trim()); if (holderAge) setAge(Number(holderAge[1]));
      if (totalPremium) setPremium(totalPremium); if (base) setGoal(base); setContractor("");
      setDetected(`${productCopy[next].name} · ${pdf.numPages} páginas · datos extraídos para revisión`);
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
    const lines = kind === "report" ? [
      ["Prima anual", `${premium.toLocaleString("es-MX")} UDI · ${money(initialPremium)}`],
      [copy.goalLabel, `${goal.toLocaleString("es-MX")} UDI · ${money(initialGoal)}`],
      ["Valor proyectado", `${money(projectedGoal)} con inflación ilustrativa de ${inflation.toFixed(1)}%`],
      ["Lectura", copy.purpose],
    ] : [
      ["Enfoque", "Presentar primero la necesidad patrimonial, después protección, aportación y cierre."],
      ["Datos clave", `Prima ${premium.toLocaleString("es-MX")} UDI; protección ${goal.toLocaleString("es-MX")} UDI; plazo ${copy.term} años.`],
      ["Validación", "Confirmar coberturas, renovaciones, exclusiones y valores garantizados contra la cotización oficial."],
      ["Cierre", "¿Le hace sentido confirmar una aportación sostenible y avanzar con la solicitud?"],
    ];
    let y = 280; for (const [label, value] of lines) { doc.setTextColor(navy); doc.setFont("helvetica", "bold"); doc.setFontSize(10); doc.text(label.toUpperCase(), 42, y); doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(muted); const wrapped = doc.splitTextToSize(value, 500); doc.text(wrapped, 42, y + 18); y += 70; }
    doc.setDrawColor("#DCE5EC"); doc.line(42, 744, 570, 744); doc.setFontSize(7); doc.text(`UDI ${udi.toFixed(6)} · Supuesto de inflación ${inflation.toFixed(1)}% · Validación humana requerida`, 42, 763);
    doc.save(`${kind === "report" ? "Patrimonia_Report" : "Advisor_Notes"}_${client.replace(/\s+/g,"_") || copy.code}.pdf`);
  }

  function changeProduct(next: Product) {
    setProduct(next);
    setReady(false);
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
    } else {
      setClient(""); setContractor(""); setGoal(45000); setPremium(3446.88); setAge(42);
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
          </div>

          <div className="form-grid">
            <label>Cliente asegurado<input value={client} onChange={(e) => setClient(e.target.value)} /></label>
            <label>Contratante<input value={contractor} onChange={(e) => setContractor(e.target.value)} placeholder="No aplica" /></label>
            <label>Edad inicial<input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} /></label>
            <label>Plazo proyectado<input type="number" value={copy.term} readOnly /><em>años</em></label>
            <label>{copy.goalLabel} en UDI<input type="number" value={goal} onChange={(e) => setGoal(Number(e.target.value))} /></label>
            <label>Prima total anual en UDI<input type="number" step="0.01" value={premium} onChange={(e) => setPremium(Number(e.target.value))} /></label>
            <label>Valor actual de la UDI<input type="number" step="0.000001" value={udi} onChange={(e) => setUdi(Number(e.target.value))} /></label>
            <label>Inflación anual<input type="number" step="0.1" value={inflation} onChange={(e) => setInflation(Number(e.target.value))} /><em>%</em></label>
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
            <div><dt>Valor proyectado</dt><dd>{money(projectedGoal)}</dd></div>
            <div><dt>Inflación</dt><dd>{inflation.toFixed(1)}%</dd></div>
          </dl>
          <div className="report-code"><small>Identificador</small><strong>{reportId}</strong></div>
          {ready && reportUrl ? <div className="deliverables">
            <a className="download" href={reportUrl} download>Descargar Patrimonia Report</a>
            <a className="download advisor" href={advisorUrl} download>Descargar Advisor Notes</a>
          </div> : ready ? <div className="deliverables"><button className="download" onClick={() => generatePdf("report")}>Descargar Patrimonia Report</button><button className="download advisor" onClick={() => generatePdf("advisor")}>Descargar Advisor Notes</button></div> : <div className="pending">Completa la validación para habilitar los dos entregables</div>}
        </aside>
      </section>

      <section className={`report-preview ${ready ? "visible" : ""}`}>
        <div><span className="eyebrow">Paquete preparado</span><h2>Patrimonia Report + Advisor Notes</h2><p>Dos PDF independientes: propuesta para el cliente y guía privada para el asesor.</p></div>
        <div className="report-kpis"><article><small>Aportación anual</small><strong>{money(initialPremium)}</strong></article><article><small>{copy.goalLabel}</small><strong>{money(projectedGoal)}</strong></article><article><small>Horizonte</small><strong>{copy.term} años</strong></article></div>
      </section>
    </main>
  );
}
