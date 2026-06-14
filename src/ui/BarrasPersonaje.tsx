import { StyleSheet, Text, View } from 'react-native';
import { BARRAS, UMBRAL_CRITICO } from '../domain/barras';
import { Estado } from '../domain/tipos';
import { COLORS, FONT, TYPE } from './theme';

interface Props {
  estado: Estado;
  /** Si va dentro de otro contenedor (p.ej. GlassPanel), quita su propio borde. */
  embedded?: boolean;
}

/**
 * HUD nativo con las 6 barras del personaje. Es la capa que React Native
 * superpone sobre la escena del motor gráfico. Color cian (lectura del mundo);
 * una barra en estado crítico (< 20%) se pinta en rojo + etiqueta "!".
 */
export function BarrasPersonaje({ estado, embedded = false }: Props) {
  return (
    <View style={[styles.panel, embedded && styles.embedded]}>
      <Text style={styles.titulo}>:: ESTADO ::</Text>
      {BARRAS.map((barra) => {
        const valor = estado[barra.id];
        const pct = Math.max(0, Math.min(1, valor / barra.max));
        const critico = pct < UMBRAL_CRITICO;
        const acento = critico ? COLORS.red : COLORS.cyan;
        return (
          <View key={barra.id} style={styles.fila}>
            <Text style={[styles.label, { color: acento }]} numberOfLines={1}>
              {barra.label}
            </Text>
            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  { width: `${pct * 100}%`, backgroundColor: acento },
                ]}
              />
            </View>
            <Text style={[styles.valor, { color: acento }]}>
              {critico ? '!' : ' '}
              {String(Math.round(valor)).padStart(3, ' ')}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderWidth: 1,
    borderColor: COLORS.cyanDim,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  embedded: {
    borderWidth: 0,
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  titulo: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    color: COLORS.cyanDim,
    letterSpacing: 2,
    marginBottom: 2,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    width: 108,
  },
  track: {
    flex: 1,
    height: 10,
    backgroundColor: COLORS.cyanFaint,
    borderRadius: 2,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 2,
  },
  valor: {
    fontFamily: FONT,
    fontSize: TYPE.caption,
    width: 36,
    textAlign: 'right',
  },
});
