import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TerminalButton } from '@/src/ui/TerminalButton';
import { COLORS, FONT, glow, LINE_HEIGHT, TYPE } from '@/src/ui/theme';

// Personaje/asistente como pixel-art ASCII (cian). El motor gráfico lo
// sustituirá luego; aquí es solo el placeholder nativo del onboarding.
const ASCII = ['┌───────────┐', '│  ▖     ▗  │', '│  ●     ●  │', '│     ▾     │', '│   \\___/   │', '└───────────┘'].join('\n');

const MENSAJE =
  'Hola. Soy tu asistente. Vamos a tomar decisiones de dinero, tiempo y vida. Tú eliges; yo te muestro a dónde llevan.';

// Screen 2 — Onboarding (personaje).
export default function Onboarding() {
  const router = useRouter();
  const escrito = useTypewriter(MENSAJE, 28);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.contenido}>
        <Text style={styles.cara}>{ASCII}</Text>

        <View style={styles.burbuja}>
          <Text style={styles.flecha}>▲</Text>
          <Text style={styles.texto}>
            {escrito}
            <Text style={styles.cursor}>█</Text>
          </Text>
        </View>
      </View>

      <View style={styles.pie}>
        <TerminalButton
          label="[ Continuar ]"
          color="cyan"
          onPress={() => router.push('/juego')}
        />
      </View>
    </SafeAreaView>
  );
}

/** Efecto máquina de escribir: revela el texto carácter por carácter. */
function useTypewriter(full: string, msPorChar: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n >= full.length) return;
    const id = setTimeout(() => setN((v) => v + 1), msPorChar);
    return () => clearTimeout(id);
  }, [n, full, msPorChar]);
  return full.slice(0, n);
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  contenido: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    gap: 28,
  },
  cara: {
    fontFamily: FONT,
    fontSize: TYPE.h1,
    color: COLORS.cyan,
    lineHeight: TYPE.h1 * 1.1,
    ...glow(COLORS.cyan, 10),
  },
  burbuja: {
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: 4,
    padding: 18,
    alignItems: 'center',
  },
  flecha: {
    color: COLORS.cyan,
    fontFamily: FONT,
    fontSize: TYPE.caption,
    marginBottom: 8,
  },
  texto: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyan,
    lineHeight: TYPE.body * LINE_HEIGHT,
    textAlign: 'center',
  },
  cursor: {
    color: COLORS.cyanDim,
  },
  pie: {
    paddingHorizontal: 28,
    paddingBottom: 12,
  },
});
