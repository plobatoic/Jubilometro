export const GUARDAR = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
export const cta = (frase, aviso) => `
        <div class="cta">
          <div class="icono" data-a="pop">${GUARDAR}</div>
          <div class="titular m relieve" data-a="sube">${frase}</div>
          <div class="url" data-a="sube" data-dur="0.6">Calcula tu caso: jubilometro.com</div>
          <div class="aviso" data-a="aparece">${aviso}</div>
        </div>`;
// cámaras 3D reutilizables
export const CAM = {
  cerca: { desde: { pos: [0, 2.9, 8.8], mira: [0, 3.05, 0] }, hasta: { pos: [0, 2.85, 7.9], mira: [0, 3.0, 0] } },
  lado: { desde: { pos: [1.6, 2.9, 10.6], mira: [0, 2.95, 0] }, hasta: { pos: [1.0, 2.85, 9.6], mira: [0, 2.9, 0] } },
  abierta: { desde: { pos: [-0.8, 3.1, 11.4], mira: [0.3, 3.0, -1] }, hasta: { pos: [-0.5, 3.0, 10.4], mira: [0.4, 2.95, -1] } },
  final: { desde: { pos: [0.2, 2.9, 12.0], mira: [0, 3.35, 0] }, hasta: { pos: [0.1, 2.9, 11.2], mira: [0, 3.3, 0] } },
  oficina: { desde: { pos: [0.6, 3.9, 10.6], mira: [0.2, 2.35, -0.6] }, hasta: { pos: [0.5, 3.8, 9.7], mira: [0.2, 2.3, -0.6] } },
};
// Base común de todos los reels (desde el 9-12-2026 todos son de muñecos)
const MUS = {
  a: { musica: "https://cdn.orshot.com/library/music/04ccbe32-a3e1-4c80-aa68-879342c36b94.m4a", musicaBucle: { ini: 2.727, fin: 13.636 } },
  b: { musica: "https://cdn.orshot.com/library/music/59610ed8-671e-4654-8b95-bc066c1bf45a.m4a", musicaBucle: { ini: 2.4, fin: 14.4 } },
  c: { musica: "https://cdn.orshot.com/library/music/26e7ebf8-2abd-406c-9eb4-bd33a4ae8d8e.m4a", musicaBucle: { ini: 2.069, fin: 14.483 } },
};
export const BASE = (m = "a") => ({ estilo: "dinamico", velo: "suave", volumenMusica: 0.08, volumenEfectos: 0.1, ...MUS[m] });
// Cierre hablado: nombra la web. En pantalla «jubilometro.com», la voz dice «jubilómetro punto com».
export const WEB = "[[jubilometro.com|jubilómetro... punto... com]]"; // 19-12-2026: con pausas, para que «punto com» se entienda
export const FINAL = (rosa = true) => ({ set: "salon", camara: CAM.final, actores: rosa
  ? { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } }
  : { luis: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "feliz" } } });
