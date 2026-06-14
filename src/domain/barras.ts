// Las barras que el jugador gestiona durante la partida.
// Son el "estado del personaje" que el HUD nativo (BarrasPersonaje) muestra
// y que los efectos de cada decisión modifican.

export type BarraId =
  | 'dinero'
  | 'tiempo'
  | 'salud'
  | 'conocimiento'
  | 'experiencia'
  | 'satisfaccion';

export interface Barra {
  id: BarraId;
  /** Etiqueta corta para el HUD (mayúsculas, estilo terminal). */
  label: string;
  /** Valor máximo de la barra. Por ahora todas 0..100. */
  max: number;
}

// Orden = orden de aparición en el HUD.
export const BARRAS: Barra[] = [
  { id: 'dinero', label: 'DINERO', max: 100 },
  { id: 'tiempo', label: 'TIEMPO', max: 100 },
  { id: 'salud', label: 'SALUD', max: 100 },
  { id: 'conocimiento', label: 'CONOCIMIENTO', max: 100 },
  { id: 'experiencia', label: 'EXPERIENCIA', max: 100 },
  { id: 'satisfaccion', label: 'SATISFACCIÓN', max: 100 },
];

/** Por debajo de este % la barra se pinta en rojo (estado crítico). */
export const UMBRAL_CRITICO = 0.2;
