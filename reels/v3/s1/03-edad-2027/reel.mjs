// Edad de jubilación en 2027. Fuente: contenido/jubilacion/edad-de-jubilacion/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("b"),
  tema: "Edad 2027", marcaAgua: "2027",
  guion: `Luis y Rosa cumplen 65 en 2027. Rosa se jubila ese día. Luis tiene que esperar dos años. ¿Por qué?

Porque desde 2027 la edad de jubilación es de 67 años.

Salvo que tengas 38 años y 6 meses cotizados: entonces te jubilas a los 65, sin recorte.

Rosa los tiene. Luis no.

Y ojo: para cobrar el 100 % de la base bastan 37 años.

Apúntatelo: 38 y medio para jubilarte a los 65, y 37 para la pensión completa.

¿Tú a qué edad te jubilas? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "celebra", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "encoge", cara: "preocupada" } } },
      html: `
        <div class="kicker" data-a="fijo">Los dos cumplen 65 en 2027</div>
        <div class="titular relieve" data-a="fijo">Ella se jubila. <span class="rojo">Él, no.</span></div>` },
    { en: "Porque desde 2027", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "neutra" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["EDAD", "65", "#1f9d6b"], a: ["EDAD", "67", "#c24b43"], en: "es de 67" }] },
      html: `
        <div class="kicker">Edad ordinaria desde 2027</div>
        <div class="cifra relieve" data-a="golpe3d">67 años</div>` },
    { en: "Salvo que tengas", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">La excepción</div>
        <div class="cifra verde relieve" data-a="golpe3d">38,5 años</div>
        <div class="titular s relieve" data-en="te jubilas a los 65" data-a="sube">cotizados: te jubilas a los 65</div>
        <div class="nota" data-en="sin recorte" data-a="aparece">Sin recorte.</div>` },
    { en: "Rosa los tiene", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "pulgar", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "encoge", cara: "preocupada" } } },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>Rosa · 38,5 años o más</span><b class="verde">65</b></div>
          <div class="par" data-en="Luis no" data-a="giro3d"><span>Luis · menos de 38,5</span><b class="rojo">67</b></div>
        </div>` },
    { en: "Y ojo", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "senala", cara: "neutra" } } },
      html: `
        <div class="kicker">No lo confundas</div>
        <div class="cifra ambar relieve" data-a="golpe3d">37 años</div>
        <div class="titular s relieve" data-a="sube">para el 100 % de la base reguladora</div>` },
    { en: "Apúntatelo", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "contenta" } } },
      html: `
        <div class="tarjeta">
          <div class="etq">Apúntatelo</div>
          <div class="par" data-a="sube"><span>Jubilarte a los 65</span><b>38,5 años</b></div>
          <div class="par" data-en="y 37 para" data-a="sube"><span>Pensión completa</span><b>37 años</b></div>
        </div>` },
    { en: "¿Tú a qué edad", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "contenta" } }, atrezo: [{ tipo: "bocadillo", quien: "rosa", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿A qué edad <span class="ambar">te jubilas tú?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Guárdalo <mark>para cuando te toque</mark>", "Disposición transitoria 7.ª LGSS (Ley 27/2011). Valores para 2027, fin del periodo transitorio.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Los dos cumplen 65 en 2027</div>
    <div class="titular relieve" data-a="fijo">Ella se jubila. <span class="rojo">Él, no.</span></div>`,
};
