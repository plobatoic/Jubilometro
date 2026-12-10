// Anticipada por profesión. Fuente: contenido/jubilacion/anticipada-por-profesion/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Por profesión", marca: "0,20", musica: "a", prota: "luis",
  guion: `Si eres bombero o policía local, te puedes jubilar hasta cinco años antes. Y sin recorte.

Son los coeficientes reductores de edad.

Por cada año trabajado en la profesión, tu edad baja una parte.

Con un coeficiente de 0,20, cada cinco años trabajados, un año antes.

Un policía local con 25 años de servicio: se jubila a los 62.

También tienen coeficientes los mineros, los forestales, el mar y los ferroviarios.

¿Tu profesión tiene coeficiente? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Bomberos y policía local", titular: "Hasta <span class=\"verde\">5 años antes</span>", pose: "senalaArriba", cara: "contenta", acc: { en: "Y sin recorte", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Son los", tipo: "titular", kicker: "Se llaman", titular: "Coeficientes <span class=\"verde\">reductores</span>" },
    { en: "Por cada año", tipo: "titular", kicker: "Cómo funcionan", titular: "Cada año trabajado <span class=\"ambar\">te adelanta</span>", set: "oficina", cara: "contenta" },
    { en: "Con un coeficiente", tipo: "cifra", kicker: "Coeficiente 0,20", cifra: "5 años = −1", color: "verde" },
    { en: "Un policía local", tipo: "lista", filas: [["Años de servicio", "25"], ["Se jubila a los", "62", "se jubila a los 62"]] },
    { en: "También tienen", tipo: "lista", filas: [["Minería", "✓"], ["Forestales", "✓", "los forestales"], ["Mar y ferrocarril", "✓", "el mar"]] },
  ],
  pregunta: { en: "¿Tu profesión", titular: "¿Tu profesión <span class=\"ambar\">tiene coeficiente?</span>" },
  final: { frase: "Pásaselo a <mark>un compañero</mark>", fuente: "Art. 206 LGSS; RD 383/2008 (bomberos) y RD 1449/2018 (policía local)." },
});
