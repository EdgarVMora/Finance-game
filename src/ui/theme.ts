import { Platform, TextStyle } from 'react-native';

/**
 * Sistema de diseño "terminal retro" del juego.
 * Dos colores semánticos:
 *   - CIAN  = el SISTEMA / MUNDO (HUD, escena, diálogo, navegación)
 *   - MAGENTA = el JUGADOR (sus decisiones / acciones)
 * Rojo reservado solo para pérdida/estado crítico.
 *
 * Tokens centralizados aquí porque el neón (glow) y los hex exactos no tienen
 * paridad 1:1 con Tailwind/NativeWind. Ver docs/References/FINANZAS_design_brief.
 */

export const COLORS = {
  bg: '#000000',
  cyan: '#00FFFF',
  magenta: '#FF2EC4',
  red: '#FF453A',
  // variantes con alpha para tracks, bordes apagados, texto secundario
  cyanDim: 'rgba(0, 255, 255, 0.55)',
  cyanFaint: 'rgba(0, 255, 255, 0.14)',
  magentaDim: 'rgba(255, 46, 196, 0.55)',
  magentaFaint: 'rgba(255, 46, 196, 0.14)',
} as const;

/**
 * Monospace estricto. El brief pide JetBrains Mono (bundle vía expo-font);
 * por ahora usamos el monospace del sistema para que el preview no dependa de
 * descargar/empaquetar la fuente. Cambiar solo este valor para hacer el swap.
 */
export const FONT = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
}) as string;

/** Escala tipográfica (pt) del brief. */
export const TYPE = {
  logo: 56,
  h1: 24,
  body: 15,
  caption: 12,
} as const;

export const LINE_HEIGHT = 1.4;

/**
 * Glow neón: solo para logo, títulos y el único elemento activo.
 * NUNCA en filas de listas/logs (mata el scroll).
 */
export function glow(color: string = COLORS.cyan, radius = 10): TextStyle {
  return {
    textShadowColor: color,
    textShadowRadius: radius,
    textShadowOffset: { width: 0, height: 0 },
  };
}
