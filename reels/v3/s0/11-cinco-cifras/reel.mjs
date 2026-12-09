// Las 5 cifras de años cotizados. Fuente: contenido/jubilacion/faltan-anos-cotizados/articulo.md y edad-de-jubilacion
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("a"),
  tema: "Años cotizados", marcaAgua: "5",
  guion: `Hay cinco números que deciden cuándo te jubilas y cuánto cobras. Y casi nadie se sabe el último.

El primero, 15 años cotizados. Es el mínimo para tener pensión. Y dos de ellos tienen que estar dentro de los últimos 15.

El segundo, 33 años. Si te despiden, con 33 años cotizados puedes jubilarte antes de tiempo.

El tercero, 35 años. Con ellos puedes irte por tu cuenta hasta dos años antes, aunque con recorte.

El cuarto, 37 años. Es lo que necesitas para cobrar el 100 % de tu base reguladora.

Y el último, el que casi nadie conoce: 38 años y medio. Con eso, en 2027 te jubilas a los 65 en vez de a los 67.

¿En cuál estás tú? Dímelo en los comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "preocupada", acciones: [{ en: "Y casi nadie", pose: "senalaArriba", cara: "sorpresa" }] } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", t: 0.3, hasta: 2.6 }] },
      html: `
        <div class="kicker" data-a="fijo">Años cotizados</div>
        <div class="titular relieve" data-a="fijo">5 números que deciden <span class="ambar">tu jubilación</span></div>` },
    { en: "El primero", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker">1 · El mínimo</div>
        <div class="cifra verde relieve" data-a="golpe3d">15 años</div>
        <div class="titular s relieve" data-a="sube">para tener pensión</div>
        <div class="nota" data-en="Y dos de ellos" data-a="aparece">2 de ellos, dentro de los últimos 15</div>` },
    { en: "El segundo", clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "preocupada" } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Despido" }] },
      html: `
        <div class="kicker">2 · Si te despiden</div>
        <div class="cifra relieve" data-a="golpe3d">33 años</div>
        <div class="titular s relieve" data-a="sube">jubilación antes de tiempo</div>` },
    { en: "El tercero", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "movilEnsena", cara: "neutra" } } },
      html: `
        <div class="kicker">3 · Por tu cuenta</div>
        <div class="cifra ambar relieve" data-a="golpe3d">35 años</div>
        <div class="titular s relieve" data-a="sube">hasta 2 años antes</div>
        <div class="nota" data-en="aunque con recorte" data-a="aparece">con recorte en la pensión</div>` },
    { en: "El cuarto", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="kicker">4 · Pensión completa</div>
        <div class="cifra verde relieve" data-a="golpe3d">37 años</div>
        <div class="titular s relieve" data-a="sube">100 % de tu base reguladora</div>` },
    { en: "Y el último", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "celebra", cara: "feliz" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["EDAD", "67", "#c24b43"], a: ["EDAD", "65", "#1f9d6b"], en: "te jubilas a los 65" }] },
      html: `
        <div class="kicker">5 · El que casi nadie conoce</div>
        <div class="cifra ambar relieve" data-a="golpe3d">38,5 años</div>
        <div class="titular s relieve" data-en="te jubilas a los 65" data-a="sube">A los 65, no a los 67</div>` },
    { en: "¿En cuál estás", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta" } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?" }] },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Mínimo</span><b>15</b></div>
          <div class="par" data-a="sube"><span>Si te despiden</span><b>33</b></div>
          <div class="par" data-a="sube"><span>Por tu cuenta</span><b>35</b></div>
          <div class="par" data-a="sube"><span>Pensión completa</span><b>37</b></div>
          <div class="par" data-a="sube"><span>Jubilarte a los 65</span><b>38,5</b></div>
        </div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("¿En cuál estás? <mark>Guárdalo</mark>", "Umbrales de la LGSS aplicables en 2027 (arts. 205, 207, 208 y 210). Consulta tu vida laboral en la Seguridad Social.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Años cotizados</div>
    <div class="titular relieve" data-a="fijo">5 números que deciden <span class="ambar">tu jubilación</span></div>`,
};
