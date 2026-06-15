import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TerminalButton } from '@/src/ui/TerminalButton';
import { COLORS, FONT, glow, TYPE } from '@/src/ui/theme';

// Screen 1 — Menú principal.
export default function Menu() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.contenido}>
        <View style={styles.logoBloque}>
          <Text style={styles.kicker}>v0.1 · DEMO</Text>
          <Text style={styles.logo}>FINANZAS</Text>
          <Text style={styles.subtitulo}>
            aprende jugando<Text style={styles.cursor}>█</Text>
          </Text>
        </View>

        <View style={styles.botones}>
          <TerminalButton
            label="[ INICIAR DEMO ]"
            variant="primary"
            color="cyan"
            onPress={() => router.push('/onboarding')}
          />
          <TerminalButton
            label="[ AJUSTES ]"
            color="cyan"
            onPress={() => router.push('/ajustes')}
          />
          <TerminalButton
            label="[ ACERCA DE ]"
            color="cyan"
            onPress={() => router.push('/acerca')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  contenido: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    gap: 56,
  },
  logoBloque: {
    alignItems: 'center',
    gap: 6,
  },
  kicker: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 6,
  },
  logo: {
    fontFamily: FONT,
    fontSize: TYPE.logo,
    fontWeight: '700',
    color: COLORS.cyan,
    letterSpacing: 2,
    ...glow(COLORS.cyan, 14),
  },
  subtitulo: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    color: COLORS.cyanDim,
    letterSpacing: 3,
  },
  cursor: {
    color: COLORS.cyan,
  },
  botones: {
    gap: 14,
  },
});
