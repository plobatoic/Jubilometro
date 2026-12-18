// Complemento de brecha de género (plus por hijos) en 2027. Fuente: contenido/cuanto-cobrare/complemento-brecha-genero/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("c"),
  tema: "Plus por hijos", marcaAgua: "+38",
  guion: `Si tuviste hijos, tu pensión puede llevar 38 euros más al mes por cada uno. Y casi uno de cada tres que lo cobra es un hombre.

Es el complemento de brecha de género: desde enero, 38,20 euros por hijo, en 14 pagas.

Con dos hijos, 76,40. Con cuatro, el máximo: 152,80 al mes.

Vale para pensiones desde febrero de 2021: jubilación, incapacidad o viudedad.

Lo cobran las madres y, con requisitos, también los padres.

Si te corresponde y no lo tienes, pídelo a la Seguridad Social.

¿Lo cobras tú? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta", acciones: [{ en: "casi uno de cada tres", pose: "senalaArriba", cara: "sorpresa" }] } } },
      html: `
        <div class="kicker" data-a="fijo">Si tuviste hijos</div>
        <div class="titular relieve" data-a="fijo"><span class="verde">+38 €</span> al mes por cada uno</div>
        <div class="nota" data-en="casi uno de cada tres" data-a="aparece">Casi 1 de cada 3 que lo cobra es un hombre.</div>` },
    { en: "Es el complemento", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta" } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Complemento por hijos" }] },
      html: `
        <div class="kicker">Complemento de brecha de género</div>
        <div class="cifra m verde relieve" data-en="38,20 euros" data-a="cuenta" data-valor="38.20" data-dec="2" data-suf=" €">0 €</div>
        <div class="titular s relieve" data-en="por hijo" data-a="sube">por hijo · 14 pagas</div>` },
    { en: "Con dos hijos", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "celebra", cara: "feliz" } } },
      html: `
        <div class="kicker">Al mes, desde enero de 2027</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>1 hijo</span><b>38,20 €</b></div>
          <div class="par" data-a="giro3d"><span>2 hijos</span><b>76,40 €</b></div>
          <div class="par" data-en="Con cuatro" data-a="sube"><span>4 hijos o más</span><b class="verde">152,80 €</b></div>
        </div>` },
    { en: "Vale para pensiones", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { rosa: { pos: [-0.4, 0.5], giro: 28, pose: "senalaArriba", cara: "neutra" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["FEB", "2021", "#3d86e0"], a: ["FEB", "2021", "#3d86e0"], en: "febrero de 2021" }] },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Ojo: solo pensiones desde</div>
          <div class="titular s"><mark>febrero de 2021</mark></div>
          <div class="nota" data-en="jubilación, incapacidad" data-a="aparece">Jubilación, incapacidad permanente o viudedad.</div>
        </div>` },
    { en: "Lo cobran las madres", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "pulgar", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa", acciones: [{ en: "también los padres", pose: "senala", cara: "contenta" }] } } },
      html: `
        <div class="kicker">¿Quién lo cobra?</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Madres</span><b class="verde">Sí</b></div>
          <div class="par" data-en="también los padres" data-a="giro3d"><span>Padres</span><b>Con requisitos</b></div>
        </div>` },
    { en: "Si te corresponde", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "movilEnsena", cara: "contenta" } } },
      html: `
        <div class="kicker">Si no lo tienes</div>
        <div class="titular relieve" data-a="golpe3d"><span class="verde">Pídelo</span></div>
        <div class="nota" data-en="a la Seguridad Social" data-a="aparece">A la Seguridad Social (INSS).</div>` },
    { en: "¿Lo cobras tú?", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "senala", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa" } }, atrezo: [{ tipo: "bocadillo", quien: "rosa", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Lo cobras <span class="ambar">tú?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Pásaselo a <mark>tu madre</mark>", "LGSS, art. 60. RDL 46/2026 (BOE 16-12-2026): 38,20 € por hijo desde enero de 2027, máximo 4 hijos.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Si tuviste hijos</div>
    <div class="titular relieve" data-a="fijo"><span class="verde">+38 €</span> al mes por cada uno</div>`,
};
