import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { COLORS, FONT, glow, TYPE } from './theme';

type Variante = 'primary' | 'secondary';
type Acento = 'cyan' | 'magenta';

interface Props {
  label: string;
  onPress?: () => void;
  /** primary = relleno sólido + texto negro; secondary = solo contorno. */
  variant?: Variante;
  /** cyan = sistema/mundo; magenta = jugador/acción. */
  color?: Acento;
  disabled?: boolean;
}

/**
 * Botón rectangular estilo terminal. Estado por opacidad (presionado 70%,
 * deshabilitado 35%) y peso de borde, nunca por color solo. Touch target >= 44pt.
 *
 * Nota: usamos un array de estilos (no la forma función de `style`) porque con
 * NativeWind (jsxImportSource) la función no se aplica al View del Pressable.
 */
export function TerminalButton({
  label,
  onPress,
  variant = 'secondary',
  color = 'cyan',
  disabled = false,
}: Props) {
  const [pressed, setPressed] = useState(false);
  const acento = color === 'cyan' ? COLORS.cyan : COLORS.magenta;
  const esPrimary = variant === 'primary';

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[
        styles.base,
        {
          borderColor: acento,
          backgroundColor: esPrimary ? acento : 'transparent',
          opacity: disabled ? 0.35 : pressed ? 0.7 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: esPrimary ? COLORS.bg : acento },
          !esPrimary && glow(acento, 8),
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderWidth: 1,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  label: {
    fontFamily: FONT,
    fontSize: TYPE.body,
    letterSpacing: 1,
  },
});
