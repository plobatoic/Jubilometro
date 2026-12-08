window.VIDEO = { tipo: 'ficha', pill: 'PAGAS EXTRA', fuente: 'Fuente: Seguridad Social', escenas: [
 { parts: [{ c: 'hook', kicker: 'TU PENSIÓN NO SON 12 PAGAS', t: '<span style="color:var(--acc)">SON 14</span>', size: 240, sub: '¿Sabes cuándo llegan las extra?', y: 180 }] },
 { parts: [{ c: 'tabla', tit: 'CUÁNDO LLEGAN', y: 160, rows: [['JUNIO', 'pensión + paga extra'], ['NOV.', 'pensión + paga extra']] }] },
 { parts: [{ c: 'cifra', k: 'CADA PAGA EXTRA', n: '1', d: 'mensualidad (si cobraste todo el semestre)', y: 160 }, { c: 'barra', y: 900, l: 'Semestre', r: '6 de 6 meses', pct: 100, txt: 'Paga extra completa' }] },
 { parts: [{ c: 'cifra', k: 'SI TE JUBILAS A MITAD', n: '½', d: 'la primera extra es proporcional', y: 160, col: '#ff8f6b' }, { c: 'barra', y: 900, l: 'Semestre', r: '3 de 6 meses', pct: 50, col: '#ff8f6b', txt: 'Paga extra a la mitad' }] },
 { parts: [{ c: 'check', tit: 'EXCEPCIÓN: 12 PAGAS', y: 160, items: [[0, 'Accidente de trabajo'], [0, 'Enfermedad profesional']] }] },
 { parts: [{ c: 'cierre', y: 260 }] },
]};
