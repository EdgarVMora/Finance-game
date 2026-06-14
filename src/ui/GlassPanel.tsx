import { BlurView } from 'expo-blur';
import { ReactNode } from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS } from './theme';

interface Props {
  children: ReactNode;
  /** Color de acento del borde/wash. cyan = sistema, magenta = jugador. */
  accent?: 'cyan' | 'magenta';
  intensity?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Panel "glassmorfismo" coherente con la estética terminal: blur oscuro real
 * (expo-blur) + un lavado tenue del color de acento + borde neón con glow.
 */
export function GlassPanel({ children, accent = 'cyan', intensity = 28, style }: Props) {
  const color = accent === 'cyan' ? COLORS.cyan : COLORS.magenta;
  const wash = accent === 'cyan' ? COLORS.cyanFaint : COLORS.magentaFaint;
  return (
    <View style={[styles.shadow, { shadowColor: color }, style]}>
      <BlurView intensity={intensity} tint="dark" style={styles.blur}>
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: wash }]} />
        <View style={[styles.border, { borderColor: color }]}>{children}</View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    borderRadius: 12,
    // Glow neón del panel (iOS). En Android el blur ya da profundidad.
    ...Platform.select({
      ios: { shadowOpacity: 0.5, shadowRadius: 16, shadowOffset: { width: 0, height: 0 } },
      default: {},
    }),
  },
  blur: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  border: {
    borderWidth: 1,
    borderRadius: 12,
  },
});
