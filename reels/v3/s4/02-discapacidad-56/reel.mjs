// Anticipada por discapacidad del 45 %. Fuente: contenido/jubilacion/anticipada-discapacidad/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Discapacidad", marca: "56", musica: "b", prota: "rosa",
  guion: `Con párkinson o espina bífida, ahora te puedes jubilar a los 56 años. Y sin recorte en la pensión.

Desde el 31 de julio de 2026, la lista de enfermedades tiene 11 nuevas.

Entre ellas, el párkinson, el Huntington y la espina bífida.

Necesitas una discapacidad del 45 % o más por una de esas enfermedades.

Haber trabajado al menos 5 años con ella. Y 15 años cotizados.

Se calcula que beneficiará a unas 50.000 personas.

¿Conoces a alguien a quien le sirva? Compártelo.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Discapacidad del 45 %", titular: "Jubilarte <span class=\"verde\">a los 56</span>", pose: "movilEnsena", cara: "contenta", acc: { en: "Y sin recorte", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Desde el 31", tipo: "cifra", kicker: "Desde el 31-7-2026", cifra: "+11", color: "verde", sub: "enfermedades nuevas" },
    { en: "Entre ellas", tipo: "lista", filas: [["Párkinson", "✓"], ["Huntington", "✓", "el Huntington"], ["Espina bífida", "✓", "y la espina"]] },
    { en: "Necesitas", tipo: "lista", filas: [["Discapacidad", "45 % o más"], ["Trabajados con ella", "5 años", "Haber trabajado"], ["Cotizados", "15 años", "Y 15 años"]], set: "oficina", cara: "contenta" },
    { en: "Se calcula", tipo: "cifra", kicker: "Beneficiarios", cifra: "50.000", color: "ambar", sub: "personas" },
  ],
  pregunta: { en: "¿Conoces a alguien", titular: "¿Conoces a alguien <span class=\"ambar\">a quien le sirva?</span>" },
  final: { frase: "Compártelo con <mark>quien lo necesite</mark>", fuente: "RD 1851/2009, ampliado por el RD 632/2026 (en vigor desde el 31-7-2026)." },
});
