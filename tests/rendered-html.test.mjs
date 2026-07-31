import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders the Patrimonia quotation workspace", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /SOSC \| Patrimonia/);
  assert.match(html, /Carga la cotización de SoluciónLine/);
  assert.match(html, /ORVI 99 10/);
  assert.match(html, /Vida Mujer/);
  assert.match(html, /Objetivo Vida/);
  const pageSource = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(pageSource, /Inversión total del cliente/);
  assert.match(html, /Patrimonia Report \+ Advisor Notes/);
  assert.doesNotMatch(html, /codex-preview/);
  await access(new URL("../public/deliverables/Patrimonia_Report_Objetivo_Vida_Nanci_Moreira.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Objetivo_Vida_Nanci_Moreira.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_ORVI_99_10_UDIS_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_ORVI_99_10_UDIS_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Star_Dotal_10_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Star_Dotal_10_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_70_Base_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_70_Base_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_65_Diana_Sanchez.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_65_Diana_Sanchez.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Dotal_10_UDIS_Diana_Sanchez.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Dotal_10_UDIS_Diana_Sanchez.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_ORVI_Nanci_Moreira.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_ORVI_Nanci_Moreira.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_70_Mario_Roldan.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_70_Mario_Roldan.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Dotal_10_UDIS_Mario_Roldan.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Dotal_10_UDIS_Mario_Roldan.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Propuesta_Patrimonial_Integral_Mario_Roldan.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_65_Ana_Belen_Venegas.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_65_Ana_Belen_Venegas.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_ORVI_99_Matilde_Torres.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_ORVI_99_Matilde_Torres.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_70_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_70_Joel_Diaz.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_70_PPR_Mario_Roldan_201000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_70_PPR_Mario_Roldan_201000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_70_Ma_Isabel_Blas_Rosas.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_70_Ma_Isabel_Blas_Rosas.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_65_Diana_Sanchez_350000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_65_Diana_Sanchez_350000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_65_Maragarito_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_65_Maragarito_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Objetivo_Vida_Maragarito_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Objetivo_Vida_Maragarito_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Objetivo_Vida_Maragarito_Oropeza_380000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Objetivo_Vida_Maragarito_Oropeza_380000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_ORVI_99_10_UDIS_Maragarito_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_ORVI_99_10_UDIS_Maragarito_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_70_Mario_Roldan_201000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_70_Mario_Roldan_201000.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Realiza_Creciente_Mario_Roldan.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Realiza_Creciente_Mario_Roldan.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_65_Jerry_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_65_Jerry_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_65_Maycol_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_65_Maycol_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_Imagina_Ser_65_Zuriel_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_Imagina_Ser_65_Zuriel_Oropeza.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Patrimonia_Report_ORVI_99_10_UDIS_Dominic_Nieto.pdf", import.meta.url));
  await access(new URL("../public/deliverables/Advisor_Notes_ORVI_99_10_UDIS_Dominic_Nieto.pdf", import.meta.url));
});
