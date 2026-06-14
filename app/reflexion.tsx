import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { TerminalButton } from '@/src/ui/TerminalButton';
import { COLORS, FONT, glow, LINE_HEIGHT, TYPE } from '@/src/ui/theme';

// Pantalla "meta" fuera de la escena: reflexión/aprendizaje (capa nativa).
export default function Reflexion() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.contenido}>
        <Text style={styles.titulo}>:: REFLEXIÓN ::</Text>
        <Text style={styles.cuerpo}>
          Aquí conectaremos tus decisiones con conceptos de finanzas personales.
        </Text>
      </View>
      <View style={styles.pie}>
        <TerminalButton label="[ Volver al menú ]" color="cyan" onPress={() => router.dismissTo('/')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  contenido: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 28, gap: 16 },
  titulo: { fontFamily: FONT, fontSize: TYPE.h1, color: COLORS.cyan, letterSpacing: 2, ...glow(COLORS.cyan, 10) },
  cuerpo: { fontFamily: FONT, fontSize: TYPE.body, color: COLORS.cyanDim, textAlign: 'center', lineHeight: TYPE.body * LINE_HEIGHT },
  pie: { paddingHorizontal: 28, paddingBottom: 12, gap: 10 },
});
