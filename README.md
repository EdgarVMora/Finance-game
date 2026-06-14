# finance-game

Juego de finanzas personales construido como novela gráfica interactiva sobre Expo.

- **Stack:** Expo SDK 54 · React Native 0.81 · expo-router · NativeWind 4 · expo-sqlite
- **Cliente:** Development Build (no Expo Go)
- **Package manager:** pnpm (único)

## Arrancar

```bash
pnpm start          # Metro; abre la dev build ya instalada en el simulador/iPhone
pnpm start --clear  # si tocaste babel/metro/tailwind o ves cosas raras
```

Recompilar nativo (`pnpm ios`) solo al agregar deps nativas o cambiar config de `app.json`.

## Estructura

```
app/        Pantallas (expo-router): index, juego, resumen, reflexion
src/
  engine/   Motor del juego (lógica pura)
  domain/   Tipos y reglas del modelo
  data/     Acceso a SQLite + seed desde content/
  content/  Contenido como datos (costos, conceptos, eventos)
  bridge/   Puente nativo <-> WebView de la novela
  ui/       Componentes nativos (NativeWind)
novela-web/ Build estático del motor de novela (WebView)
```

## Documentación

Antes de tocar configuración (babel, metro, tailwind, package.json, app.json) lee
[`docs/desarrollo.md`](docs/desarrollo.md): historial de decisiones, errores resueltos
y reglas de oro del proyecto.
</content>
