// Cinco errores que cuestan dinero. Fuentes: artículos de contenido/jubilacion/
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "5 errores", marca: "5", musica: "c", prota: "rosa",
  guion: `Cinco errores al jubilarte que te cuestan dinero para siempre. El último es el más común.

Uno: adelantarte cuando te faltan pocos meses para los 38 años y medio.

Dos: pedir la pensión más de tres meses después de dejar de trabajar.

Tres: no revisar tu vida laboral antes.

Cuatro: no pedir el complemento a mínimos si tu pensión es baja.

Y cinco: decidir sin hacer la cuenta.

¿Cuál te ha pasado? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Jubilación", titular: "<span class=\"rojo\">5 errores</span> que cuestan dinero", pose: "senalaArriba", cara: "preocupada", acc: { en: "El último", pose: "piensa", cara: "sorpresa" } },
  pasos: [
    { en: "Uno", tipo: "aviso", etq: "Error 1", titular: "Adelantarte <mark>por unos meses</mark>", pose: "encoge", cara: "preocupada" },
    { en: "Dos", tipo: "aviso", etq: "Error 2", titular: "Pedirla <mark>tarde</mark>", set: "oficina" },
    { en: "Tres", tipo: "aviso", etq: "Error 3", titular: "No revisar la <mark>vida laboral</mark>", pose: "movil" },
    { en: "Cuatro", tipo: "aviso", etq: "Error 4", titular: "No pedir el <mark>complemento</mark>", pose: "piensa" },
    { en: "Y cinco", tipo: "aviso", etq: "Error 5", titular: "Decidir <mark>sin hacer la cuenta</mark>", pose: "senalaArriba" },
  ],
  pregunta: { en: "¿Cuál te ha", titular: "¿Cuál <span class=\"ambar\">te ha pasado?</span>" },
  final: { frase: "Guárdalo y <mark>no caigas en ninguno</mark>", fuente: "Arts. 59, 205, 208 y 210 LGSS y RD 453/2022." },
});
