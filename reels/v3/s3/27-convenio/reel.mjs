// Convenio especial. Fuente: contenido/jubilacion/convenio-especial/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Convenio especial", marca: "392", musica: "b", prota: "rosa",
  guion: `Rosa dejó de trabajar a los 63. Pagando 392 euros al mes, se jubiló dos años antes y sin recorte.

Se llama convenio especial: cotizas tú cuando ya no trabajas.

Esos meses cuentan como cotizados para tu jubilación.

En 2026 cuesta unos 392 euros al mes por la base mínima.

Compensa sobre todo si te faltan pocos años para los 15, los 37 o los 38 años y medio.

Hay que pedirlo en el año siguiente a la baja.

¿Lo conocías? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "392 € al mes", titular: "y se jubiló <span class=\"verde\">2 años antes</span>", pose: "movilEnsena", cara: "contenta", acc: { en: "Pagando", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Se llama", tipo: "titular", kicker: "Se llama", titular: "Convenio <span class=\"verde\">especial</span>", nota: ["cotizas tú", "Cotizas tú, sin trabajar."] },
    { en: "Esos meses", tipo: "titular", kicker: "Lo importante", titular: "Cuenta como <span class=\"verde\">cotizado</span>", set: "oficina", cara: "contenta" },
    { en: "En 2026", tipo: "cifra", kicker: "Base mínima · 2026", cifra: "392 €/mes", color: "ambar" },
    { en: "Compensa", tipo: "lista", filas: [["Para llegar al mínimo", "15 años"], ["Para el 100 %", "37 años", "los 37"], ["Para jubilarte a los 65", "38,5 años", "38 años y medio"]] },
    { en: "Hay que pedirlo", tipo: "aviso", etq: "Plazo", titular: "En el año siguiente <mark>a la baja</mark>", pose: "senala" },
  ],
  pregunta: { en: "¿Lo conocías?", titular: "¿Conocías el <span class=\"ambar\">convenio especial?</span>" },
  final: { frase: "Guárdalo si <mark>te faltan años</mark>", fuente: "Convenio especial: Orden TAS/2865/2003. Cuota 2026 con base mínima (Orden PJC/297/2026)." },
});
