import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GlassPanel } from '@/src/ui/GlassPanel';
import { COLORS, FONT, glow, LINE_HEIGHT, TYPE } from '@/src/ui/theme';

// Screen — Acerca de. Solo información del equipo; se ampliará después.
const EQUIPO = [
  { nombre: 'Edgar Mora', rol: 'Toda la parte visual' },
  { nombre: 'Noe Osorio', rol: 'Historia y lógica financiera' },
] as const;

export default function Acerca() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.contenido}>
        <Header onBack={() => router.back()} />

        <View style={styles.intro}>
          <Text style={styles.logo}>FINANZAS</Text>
          <Text style={styles.version}>v0.1 · DEMO</Text>
          <Text style={styles.descripcion}>
            Un juego para aprender finanzas tomando decisiones.
          </Text>
        </View>

        <View style={styles.lista}>
          <Text style={styles.seccion}>// EQUIPO</Text>
          {EQUIPO.map((dev) => (
            <GlassPanel key={dev.nombre} accent="magenta" style={styles.panel}>
              <View style={styles.fila}>
                <Text style={styles.nombre}>{dev.nombre}</Text>
                <Text style={styles.rol}>{dev.rol}</Text>
              </View>
            </GlassPanel>
          ))}
        </View>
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
      <Text style={styles.titulo}>ACERCA DE</Text>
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
    gap: 32,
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
  intro: {
    gap: 6,
  },
  logo: {
    fontFamily: FONT,
    fontSize: TYPE.h1,
    fontWeight: '700',
    color: COLORS.cyan,
    letterSpacing: 2,
    ...glow(COLORS.cyan, 10),
  },
  version: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 4,
  },
  descripcion: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyanDim,
    lineHeight: TYPE.body * LINE_HEIGHT,
    marginTop: 4,
  },
  lista: {
    gap: 14,
  },
  seccion: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.magentaDim,
    letterSpacing: 3,
  },
  panel: {
    padding: 2,
  },
  fila: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 6,
  },
  nombre: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.magenta,
    letterSpacing: 1,
    ...glow(COLORS.magenta, 8),
  },
  rol: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.magentaDim,
    lineHeight: TYPE.caption * LINE_HEIGHT,
  },
});
