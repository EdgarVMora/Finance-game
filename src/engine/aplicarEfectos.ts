import { BARRAS } from '../domain/barras';
import { Efecto, Estado } from '../domain/tipos';

/**
 * Aplica los efectos de una decisión sobre el estado del personaje.
 * Cada barra queda acotada a [0, max]. Función pura: devuelve un estado nuevo.
 */
export function aplicarEfectos(estado: Estado, efectos: Efecto): Estado {
  const siguiente: Estado = { ...estado };
  for (const barra of BARRAS) {
    const delta = efectos[barra.id];
    if (delta === undefined) continue;
    siguiente[barra.id] = Math.max(0, Math.min(barra.max, siguiente[barra.id] + delta));
  }
  return siguiente;
}

/** Estado inicial de una partida nueva. */
export function estadoInicial(): Estado {
  return {
    dinero: 50,
    tiempo: 60,
    salud: 80,
    conocimiento: 20,
    experiencia: 10,
    satisfaccion: 65,
  };
}
