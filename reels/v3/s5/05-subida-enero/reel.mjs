// Subida de las pensiones en enero de 2027. Fuente: contenido/cuanto-cobrare/revalorizacion-pensiones/articulo.md (RDL 46/2026)
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("a"),
  tema: "Subida de enero", marcaAgua: "3,5",
  guion: `En enero tu pensión sube. Y si cobras la mínima con tu pareja a cargo, son 178 euros más al mes.

Ya es oficial: las pensiones suben un 3,5 %.

Con 1.000 euros, 35 más al mes. Con 1.500, 52,50. Con 2.000, 70.

Pero las mínimas suben mucho más.

La mínima sin pareja a cargo sube a 1.019 euros: 82,80 más al mes.

Y la de con pareja a cargo, a 1.434,90.

Y llega sola, sin pedir nada, con la pensión de enero.

¿Cuánto te sube a ti? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.final, actores: { luis: { pos: [-0.75, 0.6], giro: 8, pose: "movilEnsena", cara: "contenta" }, rosa: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "contenta", acciones: [{ en: "son 178", pose: "brazosArriba", cara: "sorpresa" }] } } },
      html: `
        <div class="kicker" data-a="fijo">Enero de 2027</div>
        <div class="titular relieve" data-a="fijo">Tu pensión <span class="verde">sube</span></div>
        <div class="cifra m verde relieve" data-en="son 178" data-a="golpe3d">+178 €</div>` },
    { en: "Ya es oficial", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "celebra", cara: "feliz" } } },
      html: `
        <div class="kicker">Ya es oficial</div>
        <div class="cifra verde relieve" data-a="cuenta" data-valor="3.5" data-dec="1" data-pre="+" data-suf=" %">0 %</div>
        <div class="nota" data-a="aparece">Real Decreto-ley 46/2026, BOE del 16 de diciembre.</div>` },
    { en: "Con 1.000 euros", clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "movilEnsena", cara: "contenta" } } },
      html: `
        <div class="kicker">Si cobras… sube al mes</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>1.000 €</span><b class="verde">+35 €</b></div>
          <div class="par" data-en="Con 1.500" data-a="giro3d"><span>1.500 €</span><b class="verde">+52,50 €</b></div>
          <div class="par" data-en="Con 2.000" data-a="sube"><span>2.000 €</span><b class="verde">+70 €</b></div>
        </div>` },
    { en: "Pero las mínimas", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "sorpresa" } } },
      html: `
        <div class="kicker">Pensiones mínimas</div>
        <div class="titular relieve" data-a="golpe3d">Suben <span class="ambar">mucho más</span></div>` },
    { en: "La mínima sin pareja", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker">Mínima con 65 años, sin pareja a cargo</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>2026</span><b>936,20 €</b></div>
          <div class="par" data-en="sube a 1.019" data-a="giro3d"><span>2027</span><b class="verde">1.019 €</b></div>
        </div>
        <div class="nota" data-en="82,80 más" data-a="aparece">+82,80 € al mes</div>` },
    { en: "Y la de con pareja", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.final, actores: { luis: { pos: [-0.75, 0.6], giro: 8, pose: "brazosArriba", cara: "feliz" }, rosa: { pos: [0.95, 0.3], giro: -10, pose: "celebra", cara: "feliz" } } },
      html: `
        <div class="kicker">Mínima con 65 años, con pareja a cargo</div>
        <div class="cifra m verde relieve" data-a="golpe3d">1.434,90 €</div>
        <div class="titular s relieve" data-a="sube">+178,30 € al mes</div>` },
    { en: "Y llega sola", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "pulgar", cara: "contenta" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["ENE", "2027", "#2f9e66"], a: ["ENE", "2027", "#2f9e66"], en: "llega sola" }] },
      html: `
        <div class="kicker">Sin pedir nada</div>
        <div class="titular relieve" data-a="golpe3d">Llega <span class="verde">sola</span></div>
        <div class="nota" data-en="con la pensión de enero" data-a="aparece">Con la pensión de enero. El neto puede subir algo menos por el IRPF.</div>` },
    { en: "¿Cuánto te sube", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "senala", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa" } }, atrezo: [{ tipo: "bocadillo", quien: "rosa", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Cuánto te sube <span class="ambar">a ti?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Pásaselo a <mark>un pensionista</mark>", "RDL 46/2026 (BOE 16-12-2026) y LGSS, art. 58. Mínimas de jubilación con 65 años. Importes brutos, 14 pagas.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Enero de 2027</div>
    <div class="titular relieve" data-a="fijo">Tu pensión <span class="verde">sube</span></div>`,
};
