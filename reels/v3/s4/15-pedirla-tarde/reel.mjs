// Pedirla tarde cuesta dinero. Fuente: contenido/jubilacion/solicitar-jubilacion-internet/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Pedirla a tiempo", marca: "3", musica: "b", prota: "rosa",
  guion: `Si pides la jubilación tarde, pierdes dinero. Y no te lo devuelven.

Lo ideal: pedirla en los tres meses antes o después de dejar de trabajar.

Así cobras desde el día siguiente al cese.

Si la pides más tarde, solo te pagan tres meses hacia atrás desde la solicitud.

Si esperas seis meses, pierdes tres de pensión.

Pon la fecha en el calendario.

¿Cuándo la vas a pedir? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Pedir la jubilación", titular: "Tarde <span class=\"rojo\">= perder dinero</span>", pose: "encoge", cara: "preocupada", acc: { en: "Y no te lo", pose: "senalaArriba", cara: "preocupada" } },
  pasos: [
    { en: "Lo ideal", tipo: "cifra", kicker: "Plazo ideal", cifra: "± 3 meses", color: "verde", sub: "del día que dejas de trabajar" },
    { en: "Así cobras", tipo: "titular", kicker: "Así", titular: "Cobras desde <span class=\"verde\">el día siguiente</span>", pose: "pulgar", cara: "feliz" },
    { en: "Si la pides", tipo: "aviso", etq: "Si la pides tarde", titular: "Solo <mark>3 meses</mark> hacia atrás", set: "oficina" },
    { en: "Si esperas", tipo: "lista", filas: [["Esperas", "6 meses"], ["Pierdes", "3 pensiones", "pierdes tres"]], pose: "encoge", cara: "preocupada" },
    { en: "Pon la fecha", tipo: "titular", kicker: "Consejo", titular: "Apúntalo en el <span class=\"ambar\">calendario</span>", atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["PLAZO", "3", "#1f9d6b"], a: ["PLAZO", "3", "#1f9d6b"], en: "Pon la fecha" }] },
  ],
  pregunta: { en: "¿Cuándo la vas", titular: "¿Cuándo <span class=\"ambar\">la vas a pedir?</span>" },
  final: { frase: "Guárdalo para <mark>no perder ni un mes</mark>", fuente: "Efectos económicos: RD 453/2022 y art. 53 LGSS (retroactividad de 3 meses)." },
});
