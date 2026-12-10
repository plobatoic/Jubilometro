// Documentos para jubilarse. Fuente: contenido/jubilacion/documentos-jubilacion/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Documentos", marca: "3", musica: "b", prota: "rosa",
  guion: `Para pedir la jubilación, la mayoría solo necesita tres cosas. Y la vida laboral no es una de ellas.

Uno: tu DNI. Dos: una cuenta bancaria a tu nombre. Tres: la solicitud.

La Seguridad Social ya tiene tus cotizaciones.

Pero revisa tu vida laboral un año antes. Si falta algún periodo, reclámalo con tus contratos.

Y pídela hasta tres meses antes de dejar de trabajar. Si tardas más de tres meses después, pierdes pensión.

¿Ya la has pedido? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Pedir la jubilación", titular: "Solo necesitas <span class=\"verde\">3 cosas</span>", pose: "carpeta", cara: "contenta", set: "oficina", acc: { en: "Y la vida laboral", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Uno", tipo: "lista", filas: [["1", "DNI"], ["2", "Cuenta a tu nombre", "Dos"], ["3", "La solicitud", "Tres"]] },
    { en: "La Seguridad Social", tipo: "titular", kicker: "La vida laboral", titular: "Ya la <span class=\"verde\">tienen ellos</span>" },
    { en: "Pero revisa", tipo: "aviso", etq: "Un año antes", titular: "Revisa tu <mark>vida laboral</mark>", nota: ["Si falta", "Si falta algo, reclámalo con tus contratos."], pose: "movil" },
    { en: "Y pídela", tipo: "cifra", kicker: "Plazo", cifra: "3 meses", color: "ambar", sub: "antes de dejar de trabajar", nota: ["Si tardas", "Más de 3 meses después: pierdes pensión."], set: "oficina" },
  ],
  pregunta: { en: "¿Ya la has pedido?", titular: "¿Ya la <span class=\"ambar\">has pedido?</span>" },
  final: { frase: "Guárdalo para <mark>el día que la pidas</mark>", fuente: "Seguridad Social: trámite de la pensión de jubilación. Efectos: art. 210 LGSS." },
});
