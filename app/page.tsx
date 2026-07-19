"use client";

import { useMemo, useState } from "react";

type Product = "segubeca" | "imagina";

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
    : supportedSegubeca ? `/deliverables/Patrimonia_Report_Segubeca_${goal}_UDI.pdf` : "";
  const advisorUrl = product === "imagina"
    ? "/deliverables/Advisor_Notes_Imagina_Ser.pdf"
    : supportedSegubeca ? `/deliverables/Advisor_Notes_Segubeca_${goal}_UDI.pdf` : "";

  function changeProduct(next: Product) {
    setProduct(next);
    setReady(false);
    if (next === "segubeca") {
      setClient("Rafael Tiempo Jiménez");
      setContractor("Sócrates Miguel Tiempo Calderón");
      setGoal(50000);
      setPremium(4987.32);
      setAge(6);
    } else {
      setClient("Patricia Ayala Méndez");
      setContractor("");
      setGoal(113498);
      setPremium(11238);
      setAge(52);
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
          <h1>De cotización técnica a una propuesta que el cliente entiende.</h1>
          <p>Carga la ilustración de SoluciónLine, confirma los datos y genera un Patrimonia Report con identidad Santiago Consultores.</p>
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
            <input type="file" accept="application/pdf" onChange={(e) => { setFileName(e.target.files?.[0]?.name || ""); setReady(false); }} />
            <span className="upload-icon">↑</span>
            <div><strong>{fileName || "Carga la cotización de SoluciónLine"}</strong><small>{fileName ? "Archivo listo para validación" : "PDF · máximo 20 MB"}</small></div>
            <b>{fileName ? "Cambiar" : "Seleccionar"}</b>
          </label>

          <div className="section-label">Producto detectado o seleccionado</div>
          <div className="product-switch">
            <button className={product === "segubeca" ? "selected" : ""} onClick={() => changeProduct("segubeca")}><span>EDU</span><div><strong>Segubeca 18</strong><small>Educación</small></div></button>
            <button className={product === "imagina" ? "selected" : ""} onClick={() => changeProduct("imagina")}><span>65</span><div><strong>Imagina Ser 65</strong><small>Retiro</small></div></button>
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
          </div> : ready ? <div className="pending warning">Esta meta requiere generar una plantilla validada antes de descargar.</div> : <div className="pending">Completa la validación para habilitar los dos entregables</div>}
        </aside>
      </section>

      <section className={`report-preview ${ready ? "visible" : ""}`}>
        <div><span className="eyebrow">Paquete preparado</span><h2>Patrimonia Report + Advisor Notes</h2><p>Dos PDF independientes: propuesta para el cliente y guía privada para el asesor.</p></div>
        <div className="report-kpis"><article><small>Aportación anual</small><strong>{money(initialPremium)}</strong></article><article><small>{copy.goalLabel}</small><strong>{money(projectedGoal)}</strong></article><article><small>Horizonte</small><strong>{copy.term} años</strong></article></div>
      </section>
    </main>
  );
}
