// Vender la vivienda habitual con más de 65 años: ganancia exenta de IRPF. Fuente: contenido/dinero/vender-vivienda-65/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("b"),
  tema: "Vender tu casa con más de 65", marcaAgua: "65",
  guion: `Luis vendió su piso con 180.000 euros de ganancia. Y no pagó ni un euro a Hacienda. Porque tiene más de 65 años.

Si vendes tu vivienda habitual con más de 65 años, esa ganancia no paga IRPF.

Sin esta ventaja, Luis habría pagado unos 40.000 euros.

Requisito uno: tener más de 65 años el día de la venta.

Dos: que sea tu vivienda habitual. En general, tres años viviendo en ella.

Ojo: no vale para una segunda vivienda. Y la plusvalía municipal sí se paga.

¿Venderías tu casa al jubilarte? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta", acciones: [{ en: "Porque tiene", pose: "celebra", cara: "feliz" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Escritura de venta" }] },
      html: `
        <div class="kicker" data-a="fijo">Vendió su piso</div>
        <div class="titular relieve" data-a="fijo"><span class="verde">0 €</span> a Hacienda</div>
        <div class="cifra m ambar relieve" data-en="Porque tiene" data-a="golpe3d">+65 años</div>` },
    { en: "Si vendes tu vivienda", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker">Vivienda habitual · más de 65 años</div>
        <div class="titular relieve" data-a="golpe3d">La ganancia <span class="verde">no paga IRPF</span></div>` },
    { en: "Sin esta ventaja", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "brazosArriba", cara: "sorpresa" } }, atrezo: [{ tipo: "monedas", n: 40, semilla: 5 }] },
      html: `
        <div class="kicker">Lo que se ahorró</div>
        <div class="cifra m verde relieve" data-a="cuenta" data-valor="40280" data-suf=" €">0 €</div>
        <div class="nota" data-a="aparece">Ganancia de 180.000 € (escala del ahorro de 2026).</div>` },
    { en: "Requisito uno", clase: "arriba", transicion: "giro",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "senalaArriba", cara: "contenta" } } },
      html: `<div class="paso" data-a="sube"><div class="num">1</div><div class="tx">Más de 65 años<small>el día de la venta</small></div></div>` },
    { en: "Dos: que sea", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "pulgar", cara: "contenta" } } },
      html: `
        <div class="paso" data-a="sube"><div class="num">2</div><div class="tx">Tu vivienda habitual<small>en general, 3 años viviendo en ella</small></div></div>
        <div class="nota" data-en="tres años" data-a="aparece">Si te fuiste a una residencia o con un hijo, tienes 2 años para venderla.</div>` },
    { en: "Ojo: no vale", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "encoge", cara: "preocupada" } } },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Ojo</div>
          <div class="titular s">No vale para una <mark>segunda vivienda</mark></div>
          <div class="nota" data-en="Y la plusvalía" data-a="aparece">La plusvalía municipal sí se paga.</div>
        </div>` },
    { en: "¿Venderías tu casa", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { luis: { pos: [-0.75, 0.6], giro: 8, pose: "senala", cara: "contenta" }, rosa: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa" } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Venderías tu casa <span class="ambar">al jubilarte?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Pásaselo a <mark>quien piense vender</mark>", "Ley del IRPF, art. 33.4.b. Vivienda habitual. Ejemplo ilustrativo con la escala del ahorro de 2026.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Vendió su piso</div>
    <div class="titular relieve" data-a="fijo"><span class="verde">0 €</span> a Hacienda</div>`,
};
