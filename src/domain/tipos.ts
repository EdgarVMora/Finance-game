import { BarraId } from './barras';

/**
 * Modelo de juego basado en DECISIONES (sin texto libre ni voz).
 * El jugador solo elige entre opciones predefinidas.
 *
 * Reparto de responsabilidades con el motor gráfico (web):
 *   - React Native decide QUÉ evento ocurre y aplica sus consecuencias.
 *   - El motor gráfico solo DIBUJA la escena/diálogo de ese evento.
 *   El motor nunca decide qué eventos pasan ni sus efectos.
 */

/** Estado del personaje: valor actual de cada barra. */
export type Estado = Record<BarraId, number>;

/** Cambios (deltas) que una opción aplica sobre las barras. Ej: { dinero: -10, salud: +5 }. */
export type Efecto = Partial<Record<BarraId, number>>;

/** Una decisión que el jugador puede tomar en un evento. */
export interface Opcion {
  id: string;
  /** Texto del botón de decisión. */
  texto: string;
  /** Consecuencias sobre las barras al elegir esta opción. */
  efectos: Efecto;
}

/** Un punto de decisión de la historia. */
export interface Evento {
  id: number;
  /** Id de la escena que el motor gráfico debe renderizar para este evento. */
  escena: number;
  /** Diálogo/planteamiento. Normalmente lo dibuja el motor; aquí sirve de fallback nativo. */
  prompt: string;
  /** Opciones entre las que el jugador elige (2..4). */
  opciones: Opcion[];
}
