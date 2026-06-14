# Guía de desarrollo — finance-game

Documento de referencia para no perder el contexto de cómo está armado el proyecto, qué errores tuvimos al configurarlo, y cómo trabajar día a día.

Última actualización: 2026-06-12.

---

## 1. Estado actual del proyecto

| Pieza | Versión / decisión |
|---|---|
| Expo SDK | 54 (`~54.0.34`) |
| React Native | 0.81.5 |
| React | 19.1 |
| Package manager | **pnpm** (no npm, no yarn) |
| Lockfile | `pnpm-lock.yaml` (único) |
| Estilos | NativeWind 4 + Tailwind 3.4 |
| Router | expo-router 6 (rutas planas en `app/`) |
| Animaciones | Reanimated 4.1 + react-native-worklets 0.5 |
| Cliente nativo | **Development Build** (no Expo Go) |
| Nueva arquitectura RN | Activada (`newArchEnabled: true`) |

### Estructura de carpetas

```
finance-game/
├── app/                      # Pantallas (expo-router)
│   ├── _layout.tsx           # Stack raíz, importa global.css y theme
│   ├── index.tsx             # menú de inicio
│   ├── juego.tsx             # hospeda el <WebView> de la novela
│   ├── resumen.tsx
│   └── reflexion.tsx
│
├── src/
│   ├── engine/               # MOTOR - lógica pura, sin React ni SQLite
│   ├── domain/               # MODELO - tipos y reglas
│   ├── data/                 # DATOS - acceso a SQLite/JSON
│   ├── content/              # CONTENIDO - eventos como datos
│   ├── bridge/               # PUENTE con la WebView
│   └── ui/                   # componentes nativos (NativeWind)
│
├── novela-web/dist/          # motor de novela gráfica (build estático)
├── ios/                      # generado por expo prebuild (no editar a mano)
├── docs/                     # esta carpeta
├── babel.config.js           # presets + plugin de worklets
├── metro.config.js           # withNativeWind
├── tailwind.config.js        # preset de nativewind, scan de app/ y components/
├── global.css                # @tailwind base/components/utilities
└── .npmrc                    # node-linker=hoisted (para pnpm + Metro)
```

---

## 2. Errores que tuvimos y cómo se resolvieron

Cada error está documentado con: síntoma, causa raíz, fix, y cómo evitarlo.

### Error 1: NativeWind no aplicaba estilos

**Síntoma:** las clases `className="..."` no hacían nada visible.

**Causas:**
1. `global.css` no estaba importado en el root layout.
2. `tailwind.config.js` escaneaba `./App.tsx` (que no existe con expo-router) en lugar de `./app/**`.
3. Bug de JSON en `app.json` (coma faltante) que rompía Metro.

**Fix:**
- En `app/_layout.tsx`: `import '../global.css';`
- En `tailwind.config.js`: `content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"]`
- Arreglar coma en `app.json`.

**Cómo evitarlo:** seguir la guía oficial paso a paso (https://www.nativewind.dev/docs/getting-started/installation), no asumir que el template viene listo.

---

### Error 2: `Unable to resolve module react-native-css-interop/jsx-runtime`

**Síntoma:** Metro no encuentra la dep interna de NativeWind v4.

**Causas:**
1. Dos lockfiles en conflicto: `package-lock.json` (npm) y `pnpm-lock.yaml` (pnpm).
2. pnpm por default usa "isolated node_modules" con symlinks. Metro no sigue bien esos symlinks para resolver **deps transitivas** (las deps de tus deps, como `react-native-css-interop` que es dep de `nativewind`).

**Fix:**
- Crear `.npmrc` con `node-linker=hoisted` (le dice a pnpm que aplane `node_modules/` estilo npm).
- Borrar `package-lock.json` y `node_modules/`.
- `pnpm install`.

**Cómo evitarlo:**
- **Nunca mezcles package managers** en un proyecto. Elige uno y deletea los lockfiles de los otros desde el día 1.
- Con pnpm + React Native / Expo, el `.npmrc` con `node-linker=hoisted` es prácticamente obligatorio.

---

### Error 3: `SyntaxError: private properties are not supported`

**Síntoma:** error al boot, línea ~111063 del bundle.

**Causa raíz:** `babel-preset-expo@56.0.15` instalado, pero el proyecto está en **Expo SDK 54** (espera `babel-preset-expo@~54.0.10`). El preset versión 56 emite sintaxis JS más moderna de la que el Hermes de RN 0.81 sabe parsear.

Adicionalmente: faltaba el plugin de Babel para `react-native-worklets` (necesario con Reanimated 4).

**Fix:**
- `npx expo install --check` para detectar el mismatch.
- `npx expo install --fix` para alinear las versiones.
- Agregar `plugins: ["react-native-worklets/plugin"]` a `babel.config.js`.
- `pnpm start --clear` para limpiar caché de Babel.

**Cómo evitarlo:** ver sección 4.

---

### Error 4: `No space left on device` durante `expo run:ios`

**Síntoma:** Xcode falla a media compilación con `ENOSPC`.

**Causa:** disco lleno. Los culpables clásicos son `~/.npm` (caché viejo cuando antes usabas npm), `~/Library/Developer/Xcode/DerivedData`, simuladores obsoletos, caché de CocoaPods.

**Fix de mantenimiento (correr cada 1-2 meses):**
```bash
rm -rf ~/.npm                                       # caché de npm (si ya no lo usas)
rm -rf ~/Library/Developer/Xcode/DerivedData/*      # builds intermedios de Xcode
rm -rf ~/Library/Caches/CocoaPods                   # caché de pods
rm -rf ~/.expo                                      # caché global de Expo CLI
xcrun simctl delete unavailable                     # simuladores obsoletos
pnpm store prune                                    # objetos huérfanos del store de pnpm
```

**Cómo evitarlo:** revisar `df -h /` cada tanto. Antes de un build grande, asegúrate de tener **al menos 10 GB libres**.

---

### Error 5: estilos de `Pressable` no se aplican (botón "invisible")

**Síntoma:** un `Pressable` con `style={({ pressed }) => [...]}` (forma **función**)
no pintaba ni fondo ni borde; solo el texto interno tomaba estilo. Un botón
primario (texto negro sobre fondo cian) quedaba invisible sobre el negro.

**Causa raíz:** con NativeWind activo vía `jsxImportSource` (todo el JSX pasa por
su runtime), la forma **función** del prop `style` no se propaga al View del
`Pressable`. Los estilos de `<Text>` (array de objetos) sí se aplican; por eso
el síntoma era confuso.

**Fix:** pasar `style` como **array/objeto plano**, no función. Para el estado
"pressed" usar `useState` + `onPressIn`/`onPressOut`. Ver `src/ui/TerminalButton.tsx`.

**Cómo evitarlo:** con NativeWind, evita la forma función de `style` en
componentes RN; usa array plano (y `className` o estado para variaciones).

---

## 3. Expo Go vs Development Build

### Expo Go (lo que NO estamos usando)

App de Apple/Google que viene precompilada con un set fijo de libs nativas. Está atada a **una sola versión de SDK** a la vez.

**Limitaciones que nos afectaban:**
- App Store solo te da una versión de Expo Go (la que Expo decida publicar). Si tu proyecto es SDK 54 y Expo Go en App Store es SDK 56, no funciona.
- No puedes agregar libs nativas que Expo Go no traiga (ej. `react-native-webview` con features custom, `expo-sqlite` con extensiones).
- Hermes y libs nativas vienen "fijas" de Expo, pueden no matchear tu RN.

### Development Build (lo que SÍ usamos)

Es **tu propio Expo Go**, compilado con las libs nativas exactas de tu proyecto. Una vez instalado en el simulador o iPhone, funciona igual de fluido que Expo Go pero **sin las limitaciones**.

**Ventajas concretas:**
- Hermes embebido viene de tu RN 0.81.5, no de un Expo Go ajeno → no más errores de "private properties".
- Puedes agregar cualquier dep nativa (`expo-sqlite`, `react-native-webview`, etc.) sin pedirle permiso a nadie.
- Simulador y dispositivo físico usan la misma build, sin saltos de SDK.
- Sigue habiendo hot reload, fast refresh, todo el DX de Expo.

**Costo único:** compilar una vez con Xcode (5-15 min la primera vez, segundos las siguientes).

---

## 4. Workflow día a día

### Comandos diarios (lo más común)

```bash
# Arrancar Metro y trabajar
pnpm start

# Si tocas babel/metro/tailwind config o ves cosas raras
pnpm start --clear
```

Y simplemente abres la app **ya instalada** en el simulador o el iPhone. Hot reload funciona automático.

### Cuándo SÍ tienes que recompilar nativo (`npx expo run:ios`)

Solo cuando cambias algo que afecta la capa nativa:

- **Agregaste una dep nativa nueva** (ej. `expo-sqlite`, `react-native-webview`, cualquier `expo-*` o `react-native-*` con código nativo).
- **Cambiaste config nativa** en `app.json` (íconos, splash, permisos, plugins de Expo, bundleIdentifier, etc.).
- **Cambiaste de versión de Expo SDK** o de RN.
- **Tocaste `ios/Podfile`** manualmente (raro).

En esos casos:

```bash
npx expo run:ios            # simulador
npx expo run:ios --device   # iPhone físico conectado por cable
```

Si solo cambias código JS, TypeScript, JSX, estilos NativeWind, archivos en `src/` o `app/` — **NO** necesitas `expo run:ios`. Solo `pnpm start`.

### Antes de cualquier cambio gordo de versiones

```bash
npx expo install --check    # detecta mismatches
npx expo install --fix      # arregla automático
```

### Para instalar paquetes nuevos

**No uses `pnpm add` directo para libs de Expo o RN.** Usa siempre:

```bash
pnpm expo install <paquete>
```

Eso instala la versión correcta para tu SDK. Para libs JS puras (lodash, zod, etc.) sí puedes usar `pnpm add`.

---

## 5. Troubleshooting rápido

### Cosas raras al boot / errores fantasma

```bash
rm -rf node_modules/.cache .expo
pnpm start --clear
```

Y recarga la app en el simulador (Cmd+R).

### Cache wipe nuclear (cuando lo anterior no alcanza)

```bash
watchman watch-del-all 2>/dev/null
rm -rf node_modules/.cache .expo $TMPDIR/metro-* $TMPDIR/haste-*
pnpm start --clear
```

### Algo se rompió en `node_modules`

```bash
rm -rf node_modules
pnpm install
pnpm start --clear
```

### Build de Xcode roto / errores en pods

```bash
cd ios
rm -rf Pods Podfile.lock build
pod install
cd ..
npx expo run:ios
```

### Para regenerar `ios/` desde cero (rarísimo)

```bash
rm -rf ios
npx expo prebuild --platform ios
npx expo run:ios
```

---

## 6. Reglas de oro (lo que NO hacer)

1. **No mezclar package managers.** Solo pnpm. Si ves `package-lock.json` aparecer, bórralo.
2. **No usar `pnpm add` para deps de Expo/RN.** Usar `pnpm expo install`.
3. **No editar `ios/` ni `android/` a mano.** Son carpetas generadas. Si necesitas configurar algo nativo, hacerlo desde `app.json` o un plugin de Expo.
4. **No actualizar el SDK de Expo** sin revisar la guía de upgrade oficial y correr `npx expo install --check` después.
5. **No commitear `ios/build`, `node_modules`, `.expo/`, `DerivedData`.** Ya están en `.gitignore`.
6. **No instalar libs nativas si vas a probar en Expo Go.** Solo aplica si vuelves a Expo Go por alguna razón — con dev build no hay límite.

---

## 7. Referencias

- **NativeWind v4**: https://www.nativewind.dev/docs/getting-started/installation
- **Expo SDK 54 docs**: https://docs.expo.dev/versions/v54.0.0/
- **Development Builds**: https://docs.expo.dev/develop/development-builds/introduction/
- **Reanimated + Expo**: https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started
- **pnpm + React Native**: https://pnpm.io/npmrc#node-linker (sobre por qué `hoisted`)

---

## 8. Decisiones pendientes / TODOs del setup

- [x] Limpiar template starter: eliminados `components/`, `constants/`, `hooks/use-theme-color.ts`, `scripts/reset-project.js`, logos de React en `assets/`, README genérico y script `reset-project`. Solo se conservó `hooks/use-color-scheme.ts` (+ `.web.ts`) que usa `_layout.tsx`.
- [ ] Decidir si quieres un alias `@src/*` → `./src/*` en `tsconfig.json` para imports más limpios (hoy `@/*` → `./*` ya cubre `@/src/...`).
- [ ] Agregar `react-native-webview` cuando arranques con la novela (requiere `expo run:ios` después).
- [ ] Agregar `expo-sqlite` cuando arranques con persistencia (requiere `expo run:ios` después).
