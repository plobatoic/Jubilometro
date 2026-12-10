// Jubilación flexible. Fuente: contenido/jubilacion/flexible/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Jubilación flexible", marca: "+25%", musica: "b", prota: "rosa",
  guion: `Rosa se jubiló y, ocho meses después, volvió a trabajar. Ahora cobra 975 euros de pensión más su sueldo.

Es la jubilación flexible: ya jubilada, trabajas a tiempo parcial.

Desde agosto de 2026, la jornada puede ir del 33 % al 80 %.

La pensión baja según lo que trabajas. Rosa trabaja al 60 %: le quedaría el 40 %.

Pero si empiezas al menos seis meses después de jubilarte, te suman un 25 % más.

Y avisa a la Seguridad Social antes de empezar.

¿Volverías a trabajar? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Jubilada y trabajando", titular: "<span class=\"verde\">975 €</span> de pensión + sueldo", pose: "movilEnsena", cara: "feliz", acc: { en: "Ahora cobra", pose: "celebra", cara: "feliz" } },
  pasos: [
    { en: "Es la jubilación", tipo: "titular", kicker: "Se llama", titular: "Jubilación <span class=\"verde\">flexible</span>" },
    { en: "Desde agosto", tipo: "cifra", kicker: "Jornada", cifra: "33 – 80 %", color: "ambar" },
    { en: "La pensión baja", tipo: "lista", filas: [["Pensión", "1.500 €"], ["Trabaja al 60 %", "le queda 600 €", "Rosa trabaja"]] },
    { en: "Pero si empiezas", tipo: "cifra", kicker: "6 meses después o más", cifra: "+25 %", color: "verde", nota: ["te suman", "600 + 375 = 975 €"], pose: "celebra", cara: "feliz" },
    { en: "Y avisa", tipo: "aviso", etq: "Importante", titular: "Avisa <mark>antes de empezar</mark>", set: "oficina" },
  ],
  pregunta: { en: "¿Volverías", titular: "¿Volverías <span class=\"ambar\">a trabajar?</span>" },
  final: { frase: "Guárdalo para <mark>cuando te jubiles</mark>", fuente: "RD 416/2026 (desde el 28-8-2026). Cuantía del incremento: confírmala con el INSS." },
});
