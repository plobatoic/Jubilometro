// Pedir la jubilación por internet. Fuente: contenido/jubilacion/solicitar-jubilacion-internet/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Por internet", marca: "@", musica: "c", prota: "rosa",
  guion: `Puedes pedir la jubilación desde el sofá. Sin cita y sin certificado digital.

Si tienes [[Cl@ve|clave]] o certificado, entras en Tu Seguridad Social.

Si no, en la sede electrónica: tu correo, una foto del DNI y un selfi.

Revisas tus datos, eliges la fecha, pones tu cuenta y firmas.

Y guarda el justificante.

Pídela en los tres meses antes o después de dejar de trabajar: así cobras desde el día siguiente.

¿La pedirías por internet? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Pedir la jubilación", titular: "Desde el sofá, <span class=\"verde\">sin cita</span>", pose: "movilEnsena", cara: "feliz", acc: { en: "Sin cita", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Si tienes", tipo: "lista", filas: [["Con Cl@ve o certificado", "Tu Seguridad Social"]] },
    { en: "Si no", tipo: "lista", filas: [["Correo", "✓"], ["Foto del DNI", "✓", "una foto"], ["Un selfi", "✓", "y un selfi"]], pose: "movil" },
    { en: "Revisas", tipo: "lista", filas: [["1", "Revisa tus datos"], ["2", "Elige la fecha", "eliges la fecha"], ["3", "Cuenta y firma", "pones tu cuenta"]] },
    { en: "Y guarda", tipo: "aviso", etq: "No lo olvides", titular: "Guarda <mark>el justificante</mark>", set: "oficina", cara: "contenta" },
    { en: "Pídela", tipo: "cifra", kicker: "Plazo", cifra: "± 3 meses", color: "ambar", sub: "del día que dejas de trabajar" },
  ],
  pregunta: { en: "¿La pedirías", titular: "¿La pedirías <span class=\"ambar\">por internet?</span>" },
  final: { frase: "Guárdalo para <mark>el día que la pidas</mark>", fuente: "Sede electrónica de la Seguridad Social. Efectos: RD 453/2022." },
});
