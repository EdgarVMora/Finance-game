import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInLeft,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight,
} from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Evento } from '@/src/domain/tipos';
import { aplicarEfectos, estadoInicial } from '@/src/engine/aplicarEfectos';
import { BarrasPersonaje } from '@/src/ui/BarrasPersonaje';
import { GlassPanel } from '@/src/ui/GlassPanel';
import { TerminalButton } from '@/src/ui/TerminalButton';
import { COLORS, FONT, glow, LINE_HEIGHT, TYPE } from '@/src/ui/theme';

/**
 * Eventos de muestra SOLO para el preview. En producción vendrán de
 * src/content y los servirá el motor del juego. React Native decide qué evento
 * se juega; el motor gráfico solo dibujará la escena (`escena`).
 */
const EVENTOS_DEMO: Evento[] = [
  {
    id: 1,
    escena: 101,
    prompt: 'Primer mes fuera de casa. Te alcanza para una cosa este finde.',
    opciones: [
      { id: 'a', texto: 'Salir con amigos', efectos: { dinero: -15, satisfaccion: +12, tiempo: -10 } },
      { id: 'b', texto: 'Tomar un curso online', efectos: { dinero: -10, conocimiento: +15, tiempo: -15 } },
      { id: 'c', texto: 'Ahorrar y descansar', efectos: { dinero: +8, salud: +10, satisfaccion: -5 } },
    ],
  },
  {
    id: 2,
    escena: 102,
    prompt: 'Te ofrecen un trabajo temporal de fin de semana. Paga bien.',
    opciones: [
      { id: 'a', texto: 'Aceptar el turno completo', efectos: { dinero: +20, experiencia: +12, salud: -12 } },
      { id: 'b', texto: 'Solo medio turno', efectos: { dinero: +10, experiencia: +6, tiempo: -8 } },
      { id: 'c', texto: 'Rechazar, priorizar estudio', efectos: { conocimiento: +12, dinero: -5 } },
    ],
  },
];

// Screen 3 (rediseñada) — Núcleo del juego: escena amplia + chrome flotante.
export default function Juego() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [estado, setEstado] = useState(estadoInicial);
  const [mes, setMes] = useState(1);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [estadoAbierto, setEstadoAbierto] = useState(false);

  const evento = useMemo(() => EVENTOS_DEMO[(mes - 1) % EVENTOS_DEMO.length], [mes]);

  function elegir(efectos: Parameters<typeof aplicarEfectos>[1]) {
    setEstado((prev) => aplicarEfectos(prev, efectos));
    setMes((m) => m + 1);
  }

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        {/* Escena: ahora abarca casi toda la pantalla. La dibuja el motor gráfico. */}
        <View style={styles.escena}>
          <Text style={styles.escenaTag}>[ MOTOR GRÁFICO · escena {evento.escena} ]</Text>
          <ScrollView contentContainerStyle={styles.escenaBody}>
            <Text style={styles.dialogo}>&gt; {evento.prompt}</Text>
          </ScrollView>
        </View>

        {/* Decisiones del jugador (magenta = acción del jugador) */}
        <View style={styles.decisiones}>
          <Text style={styles.decisionesTag}>:: TU DECISIÓN ::</Text>
          {evento.opciones.map((op) => (
            <TerminalButton
              key={op.id}
              label={op.texto}
              color="magenta"
              onPress={() => elegir(op.efectos)}
            />
          ))}
        </View>
      </SafeAreaView>

      {/* --- Chrome flotante --- */}

      {/* Botón de menú: glass, arriba a la derecha */}
      <Pressable
        onPress={() => setMenuAbierto(true)}
        style={[styles.menuBtn, { top: insets.top + 8 }]}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Abrir menú"
      >
        <GlassPanel style={styles.menuBtnGlass}>
          <Text style={styles.menuIcono}>≡</Text>
        </GlassPanel>
      </Pressable>

      {/* Pestaña "ESTADO": asoma por el borde izquierdo */}
      <Pressable
        onPress={() => setEstadoAbierto(true)}
        style={styles.tab}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Ver estado del personaje"
      >
        <GlassPanel style={styles.tabGlass}>
          <View style={styles.tabContenido}>
            {'ESTADO'.split('').map((c, i) => (
              <Text key={i} style={styles.tabLetra}>
                {c}
              </Text>
            ))}
            <Text style={styles.tabChevron}>»</Text>
          </View>
        </GlassPanel>
      </Pressable>

      {/* --- Overlays --- */}

      {menuAbierto && (
        <Overlay onClose={() => setMenuAbierto(false)}>
          <Animated.View
            entering={SlideInRight.duration(220)}
            exiting={SlideOutRight.duration(180)}
            style={[styles.menuPanelWrap, { top: insets.top + 8 }]}
          >
            <GlassPanel style={styles.menuPanel}>
              <View style={styles.menuPanelInner}>
                <Text style={styles.menuMes}>MES {String(mes).padStart(2, '0')}</Text>
                <View style={styles.divisor} />
                <MenuItem label="Guardar partida" onPress={() => setMenuAbierto(false)} />
                <MenuItem label="Ajustes" onPress={() => setMenuAbierto(false)} />
                <MenuItem
                  label="Terminar partida"
                  onPress={() => {
                    setMenuAbierto(false);
                    router.push('/resumen');
                  }}
                />
              </View>
            </GlassPanel>
          </Animated.View>
        </Overlay>
      )}

      {estadoAbierto && (
        <Overlay onClose={() => setEstadoAbierto(false)}>
          <Animated.View
            entering={SlideInLeft.duration(220)}
            exiting={SlideOutLeft.duration(180)}
            style={[styles.estadoPanelWrap, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }]}
          >
            <GlassPanel style={styles.estadoPanel}>
              <View style={styles.estadoPanelInner}>
                <BarrasPersonaje estado={estado} embedded />
                <Pressable onPress={() => setEstadoAbierto(false)} style={styles.cerrar} hitSlop={8}>
                  <Text style={styles.cerrarTxt}>« cerrar</Text>
                </Pressable>
              </View>
            </GlassPanel>
          </Animated.View>
        </Overlay>
      )}
    </View>
  );
}

/** Fondo difuminado a pantalla completa + cierre al tocar fuera del panel. */
function Overlay({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  return (
    <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(160)} style={StyleSheet.absoluteFill}>
      <BlurView intensity={24} tint="dark" style={StyleSheet.absoluteFill} />
      <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Cerrar" />
      {children}
    </Animated.View>
  );
}

/** Fila de menú dentro del panel glass. */
function MenuItem({ label, onPress }: { label: string; onPress: () => void }) {
  const [pressed, setPressed] = useState(false);
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[styles.menuItem, pressed && { opacity: 0.6 }]}
      accessibilityRole="button"
    >
      <Text style={styles.menuItemTxt}>› {label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  safe: {
    flex: 1,
    paddingHorizontal: 16,
    gap: 14,
  },
  // Escena
  escena: {
    flex: 1,
    marginTop: 8,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderStyle: 'dashed',
    borderRadius: 4,
    padding: 16,
  },
  escenaTag: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 1,
    marginBottom: 10,
    // deja aire para no chocar con el botón de menú flotante
    paddingRight: 52,
  },
  escenaBody: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  dialogo: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyan,
    lineHeight: TYPE.body * LINE_HEIGHT,
  },
  // Decisiones
  decisiones: {
    gap: 10,
    paddingBottom: 4,
  },
  decisionesTag: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.magentaDim,
    letterSpacing: 2,
  },
  // Botón de menú flotante
  menuBtn: {
    position: 'absolute',
    right: 16,
  },
  menuBtnGlass: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcono: {
    fontFamily: FONT,
    fontSize: 22,
    color: COLORS.cyan,
    ...glow(COLORS.cyan, 8),
  },
  // Pestaña ESTADO (asoma por la izquierda)
  tab: {
    position: 'absolute',
    left: -1,
    top: '34%',
  },
  tabGlass: {
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  tabContenido: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingLeft: 6,
    paddingRight: 9,
    gap: 1,
  },
  tabLetra: {
    fontFamily: FONT,
    fontSize: 11,
    color: COLORS.cyan,
    letterSpacing: 1,
    ...glow(COLORS.cyan, 6),
  },
  tabChevron: {
    fontFamily: FONT,
    fontSize: 12,
    color: COLORS.cyanDim,
    marginTop: 4,
  },
  // Panel del menú
  menuPanelWrap: {
    position: 'absolute',
    right: 16,
  },
  menuPanel: {
    width: 240,
  },
  menuPanelInner: {
    padding: 16,
    gap: 4,
  },
  menuMes: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyan,
    letterSpacing: 2,
    ...glow(COLORS.cyan, 8),
  },
  divisor: {
    height: 1,
    backgroundColor: COLORS.cyanFaint,
    marginVertical: 8,
  },
  menuItem: {
    minHeight: 44,
    justifyContent: 'center',
  },
  menuItemTxt: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyan,
  },
  // Panel del estado
  estadoPanelWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: 12,
    paddingRight: 24,
  },
  estadoPanel: {
    width: '88%',
    maxWidth: 360,
  },
  estadoPanelInner: {
    padding: 18,
    gap: 16,
  },
  cerrar: {
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
  },
  cerrarTxt: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 1,
  },
});
