// Lo que cambia en 2027. Fuente: contenido/jubilacion/edad-de-jubilacion/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Cambia en 2027", marca: "2027", musica: "c", prota: "luis",
  guion: `Mañana empieza 2027 y la jubilación cambia. Estas son las cuatro cifras nuevas.

Uno: la edad ordinaria llega a los 67 años.

Dos: con 38 años y medio cotizados, te jubilas a los 65, sin recorte.

Tres: para cobrar el 100 % necesitas 37 años cotizados.

Cuatro: el mínimo sigue en 15 años, dos de ellos en los últimos 15.

Y con 2027 se acaba el calendario de subidas: estas edades ya no cambian.

¿A ti cuál te afecta? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Desde mañana", titular: "La jubilación <span class=\"ambar\">cambia en 2027</span>", pose: "senalaArriba", cara: "sorpresa", acc: { en: "Estas son", pose: "senala", cara: "contenta" }, bocadillo: "!" },
  pasos: [
    { en: "Uno", tipo: "cifra", kicker: "1 · Edad ordinaria", cifra: "67 años", color: "ambar" },
    { en: "Dos", tipo: "cifra", kicker: "2 · A los 65 sin recorte", cifra: "38,5 años", color: "verde", sub: "cotizados" },
    { en: "Tres", tipo: "cifra", kicker: "3 · Pensión completa", cifra: "37 años", color: "verde", sub: "para el 100 %", set: "oficina", cara: "contenta" },
    { en: "Cuatro", tipo: "cifra", kicker: "4 · Mínimo", cifra: "15 años", sub: "2 en los últimos 15" },
    { en: "Y con 2027", tipo: "titular", kicker: "Fin del calendario", titular: "Estas edades <span class=\"verde\">ya no cambian</span>", pose: "pulgar", cara: "feliz" },
  ],
  pregunta: { en: "¿A ti cuál", titular: "¿Cuál <span class=\"ambar\">te afecta a ti?</span>" },
  final: { frase: "Guárdalo: <mark>son las cifras de 2027</mark>", fuente: "Arts. 205, 209 y 210 y disp. trans. 7.ª y 9.ª de la LGSS." },
});
