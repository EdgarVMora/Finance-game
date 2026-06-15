import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassPanel } from '@/src/ui/GlassPanel';
import { COLORS, FONT, glow, LINE_HEIGHT, TYPE } from '@/src/ui/theme';

// Screen — Ajustes. Solo presentación: los controles muestran un valor pero
// todavía NO hacen nada (sin estado real de brillo/volumen/idioma). El cableado
// de funcionalidad llega después.
const BRILLO = 0.7;
const VOLUMEN = 0.5;
const IDIOMAS = ['ES', 'EN'] as const;
const IDIOMA_ACTIVO = 'ES';

export default function Ajustes() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.contenido}>
        <Header onBack={() => router.back()} />

        <View style={styles.lista}>
          <GlassPanel accent="cyan" style={styles.panel}>
            <View style={styles.fila}>
              <Text style={styles.etiqueta}>BRILLO</Text>
              <Barra valor={BRILLO} />
            </View>
          </GlassPanel>

          <GlassPanel accent="cyan" style={styles.panel}>
            <View style={styles.fila}>
              <Text style={styles.etiqueta}>VOLUMEN</Text>
              <Barra valor={VOLUMEN} />
            </View>
          </GlassPanel>

          <GlassPanel accent="cyan" style={styles.panel}>
            <View style={styles.fila}>
              <Text style={styles.etiqueta}>IDIOMA</Text>
              <View style={styles.opciones}>
                {IDIOMAS.map((id) => {
                  const activo = id === IDIOMA_ACTIVO;
                  return (
                    <Text
                      key={id}
                      style={[styles.opcion, activo ? styles.opcionActiva : styles.opcionInactiva]}
                    >
                      {activo ? `[${id}]` : ` ${id} `}
                    </Text>
                  );
                })}
              </View>
            </View>
          </GlassPanel>
        </View>

        <Text style={styles.nota}>// controles de demostración — sin función todavía</Text>
      </View>
    </SafeAreaView>
  );
}

/** Cabecera reutilizable: volver + título. */
function Header({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Volver" hitSlop={12}>
        <Text style={styles.volver}>← VOLVER</Text>
      </Pressable>
      <Text style={styles.titulo}>AJUSTES</Text>
    </View>
  );
}

/** Barra de progreso ASCII (bloques llenos/vacíos) + porcentaje. */
function Barra({ valor }: { valor: number }) {
  const total = 12;
  const llenos = Math.round(valor * total);
  const barra = '█'.repeat(llenos) + '░'.repeat(total - llenos);
  return (
    <View style={styles.barraBloque}>
      <Text style={styles.barra}>{barra}</Text>
      <Text style={styles.porcentaje}>{Math.round(valor * 100)}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  contenido: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 12,
    gap: 28,
  },
  header: {
    gap: 16,
  },
  volver: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 2,
  },
  titulo: {
    fontFamily: FONT,
    fontSize: TYPE.h1,
    fontWeight: '700',
    color: COLORS.cyan,
    letterSpacing: 2,
    ...glow(COLORS.cyan, 12),
  },
  lista: {
    gap: 14,
  },
  panel: {
    padding: 2,
  },
  fila: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  etiqueta: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 3,
  },
  barraBloque: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  barra: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyan,
    letterSpacing: 1,
  },
  porcentaje: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyanDim,
  },
  opciones: {
    flexDirection: 'row',
    gap: 12,
  },
  opcion: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    letterSpacing: 1,
  },
  opcionActiva: {
    color: COLORS.cyan,
    ...glow(COLORS.cyan, 8),
  },
  opcionInactiva: {
    color: COLORS.cyanDim,
  },
  nota: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    lineHeight: TYPE.caption * LINE_HEIGHT,
  },
});
