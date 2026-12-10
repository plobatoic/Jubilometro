// Si te faltan pocos meses. Fuente: contenido/jubilacion/compensa-jubilarse-antes/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Pocos meses", marca: "21%", musica: "c", prota: "luis",
  guion: `Si te faltan pocos meses para los 38 años y medio cotizados, no te jubiles antes. Te puede costar un 21 % para siempre.

Con 38 años y medio, tu edad de jubilación baja de 67 a 65.

Si te adelantas sin ellos, te jubilas a los 65 con un 21 % de recorte.

Si trabajas esos meses que faltan, te jubilas a la misma edad y sin recorte.

Unos meses de trabajo contra un 21 % de por vida.

¿Cuántos meses te faltan? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Te faltan pocos meses", titular: "<span class=\"rojo\">No te adelantes</span>", pose: "senalaArriba", cara: "preocupada", acc: { en: "Te puede costar", pose: "encoge", cara: "preocupada" } },
  pasos: [
    { en: "Con 38", tipo: "lista", filas: [["Sin 38,5 años", "67 años"], ["Con 38,5 años", "65 años", "a 65"]] },
    { en: "Si te adelantas", tipo: "cifra", kicker: "A los 65 sin ellos", cifra: "−21 %", color: "rojo", pose: "encoge", cara: "preocupada" },
    { en: "Si trabajas", tipo: "cifra", kicker: "A los 65 con ellos", cifra: "0 %", color: "verde", sub: "de recorte", pose: "celebra", cara: "feliz" },
    { en: "Unos meses", tipo: "titular", kicker: "La cuenta", titular: "Unos meses <span class=\"ambar\">contra un 21 %</span>", set: "oficina", cara: "contenta" },
  ],
  pregunta: { en: "¿Cuántos meses", titular: "¿Cuántos meses <span class=\"ambar\">te faltan?</span>" },
  final: { frase: "Guárdalo antes de <mark>adelantarte</mark>", fuente: "Arts. 205 y 208 LGSS: edad ordinaria y coeficientes de 2027." },
});
