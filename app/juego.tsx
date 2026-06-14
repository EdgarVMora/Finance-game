import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { aplicarEfectos, estadoInicial } from '@/src/engine/aplicarEfectos';
import { Evento } from '@/src/domain/tipos';
import { BarrasPersonaje } from '@/src/ui/BarrasPersonaje';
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

// Screen 3 (rediseñada) — Núcleo del juego: HUD + escena + decisiones.
export default function Juego() {
  const router = useRouter();
  const [estado, setEstado] = useState(estadoInicial);
  const [mes, setMes] = useState(1);

  const evento = useMemo(
    () => EVENTOS_DEMO[(mes - 1) % EVENTOS_DEMO.length],
    [mes],
  );

  function elegir(efectos: Parameters<typeof aplicarEfectos>[1]) {
    setEstado((prev) => aplicarEfectos(prev, efectos));
    setMes((m) => m + 1);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Cabecera */}
      <View style={styles.header}>
        <Text style={styles.marca}>FINANZAS</Text>
        <Text style={styles.mes}>MES {String(mes).padStart(2, '0')}</Text>
      </View>

      {/* HUD de barras (capa nativa sobre la escena) */}
      <BarrasPersonaje estado={estado} />

      {/* Área de la escena: la dibuja el motor gráfico (WebView). Placeholder. */}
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
        <TerminalButton
          label="[ Terminar partida ]"
          color="cyan"
          onPress={() => router.push('/resumen')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
    paddingHorizontal: 16,
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
  },
  marca: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyan,
    letterSpacing: 2,
    ...glow(COLORS.cyan, 8),
  },
  mes: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 2,
  },
  escena: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderStyle: 'dashed',
    borderRadius: 4,
    padding: 14,
  },
  escenaTag: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 1,
    marginBottom: 10,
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
});
