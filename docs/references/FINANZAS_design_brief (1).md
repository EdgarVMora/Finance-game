# FINANZAS — Design Brief (for Claude Design)

> **How to use this file:** This is the master spec. For a single screen, paste the
> **Base Style Block** first, then the relevant **Screen** section. Everything else
> (color system, components, iOS rules) is shared context that should hold across all screens.
>
> Brief is written in English (instruction language); **all in-app copy stays in Spanish**
> exactly as written here.

---

## 0. Base Style Block — copy at the start of every request

```
Create a high-fidelity mobile UI design for an iOS game called "FINANZAS".
Aesthetic: pure retro terminal / hacker style. Background is solid black (#000000).
TWO-COLOR SYSTEM:
  - CYAN (#00FFFF) = the SYSTEM / WORLD: terminal output, logs, logo, borders,
    primary confirm actions, navigation chrome.
  - MAGENTA (#FF2EC4) = the PLAYER / TOOLS: inventory, microphone control,
    text-input control, tool icons — anything "in the player's hand."
Typography: strict bundled monospace (JetBrains Mono; iOS fallback Menlo/Courier).
Style: clean, minimalist, high-contrast, neon glow used sparingly. Must respect iOS
safe areas (Dynamic Island top, home indicator bottom) and a 44pt minimum touch target.
```

---

## 1. The two-color system (the most important section)

The single-color brief was abandoned on purpose: one color gives no reliable way to
express hierarchy, state, or the difference between "the world talking to you" and "your
own tools." The fix is a **semantic** split, not a decorative one.

| Color | Hex | Meaning | Used for |
|-------|-----|---------|----------|
| Cyan | `#00FFFF` | System / world / output | Terminal log text, logo, screen borders, primary buttons, titles |
| Magenta | `#FF2EC4` | Player / tools / input | Inventory panel + chips, microphone button, text-input button, tool icons |
| Black | `#000000` | Surface | Background everywhere, and text *on top of* a filled button |

`#FF2EC4` is a hot-magenta that pairs canonically with cyan (cyberpunk), reads cleanly on
black, and is distinguishable from cyan for most color-vision deficiencies. If you prefer a
warmer secondary, **amber `#FFB000`** is the drop-in alternative — keep the *meaning* the same.

### Hierarchy & state (with only two hues)

Because we have few colors, state is expressed through **four levers**, never color alone:

- **Inverted fill** — Primary action = solid color background + black text. Secondary = outline only.
- **Opacity** — Disabled = 35% opacity. Pressed = 70%.
- **Border weight** — Default 1px; focused/active 2px.
- **Glow** — Active element gets a soft `textShadow`; everything else stays flat.

> Accessibility rule: never communicate state or meaning by color *only*. Always pair with a
> label, icon, or border change so the UI works for colorblind users and in grayscale.

### Optional semantic color (use sparingly)

For a finance game, win/loss feedback may want one reserved accent: iOS system red
`#FF453A` for losses/errors. Treat it as an *exception*, not part of the everyday palette.

---

## 2. Typography

- **Font:** bundle **JetBrains Mono** (free, OFL). Do **not** request "SF Mono" by name — it
  is not reliably addressable in React Native without bundling. iOS-native fallbacks if
  unbundled: `Menlo`, `Courier`, `Courier New`.
- **Type scale (pt):** Logo 56 · H1 24 · Body/Log 15 · Caption 12.
- **Line height:** ~1.4× for monospace legibility in long logs.
- **Dynamic Type:** allow font scaling where feasible (don't hard-lock every size) so the app
  passes accessibility review.
- **Case:** UPPERCASE for the logo and primary buttons fits the terminal vibe; sentence case
  for log/narrative text to stay readable.

### Glow treatment
Neon glow = soft shadow on **logo, screen titles, and the single active element only**
(in RN: `textShadowColor`, `textShadowRadius: 8–12`, small `textShadowOffset`).
**Never** apply glow to individual log lines — it destroys list scroll performance.

---

## 3. iOS / App Store compliance constraints

Bake these in so Claude Design doesn't produce something that fails review:

- **Safe areas:** reserve top inset for Dynamic Island / notch and bottom inset for the home
  indicator. No content or tappable control flush against these edges.
- **Touch targets:** every interactive element ≥ **44×44 pt** (HIG minimum). The bottom
  HABLAR / ESCRIBIR buttons must be tall enough to comfortably clear this.
- **Contrast:** cyan-on-black and magenta-on-black both exceed WCAG AA — good. Avoid putting
  cyan text on a magenta fill or vice versa (low contrast, eye strain).
- **Microphone feature:** the mic requires runtime permission and Info.plist usage strings
  (`NSMicrophoneUsageDescription`, and `NSSpeechRecognitionUsageDescription` if transcribing).
  Design a permission-priming state for the mic button (idle → requesting → recording → denied).
- **No strobe / rapid flashing:** glitch or flicker effects must stay slow and subtle
  (seizure-safety guideline). Honor "Reduce Motion."
- **Don't imitate system UI deceptively** (no fake iOS dialogs/alerts that mimic Apple chrome).
- **Dark appearance is intrinsic** — this is an always-dark app; no light mode required, but
  state it explicitly so the design doesn't assume adaptive theming.

---

## 4. Screens

### Screen 1 — Main Menu
Vertically centered Flexbox. Large bold typographic logo **"FINANZAS"** (cyan, with glow) at
top. Below it, a stack of three full-width rectangular buttons with thin cyan borders:

1. `[ INICIAR DEMO ]` — **primary** (solid cyan fill, black text).
2. `[ AJUSTES ]` — secondary (cyan outline, cyan text).
3. `[ ACERCA DE ]` — tertiary (cyan outline, cyan text).

No tab bars, no toolbars. Copy is editable placeholder; keep three buttons.

### Screen 2 — Onboarding (Character)
Centered. A small simple AI/character icon rendered as **ASCII / pixel-art vector** (cyan).
A rectangular **speech bubble** with thin cyan border beside or above it, containing inviting
text in Spanish (e.g., *"Hola. Soy tu asistente. Probemos juntos las herramientas que tienes
a la mano."*). Below the bubble: a single `[ Continuar ]` button (cyan outline).
If the bubble text "types in" character-by-character, note it as a typewriter animation.

### Screen 3 — Core Gameplay
Vertical layout driven by **flex, not fixed percentages**:

1. **Terminal area (`flex: 3`)** — enclosed in a thin **cyan dashed or solid border**.
   Scrollable log of command/chat-style lines (cyan monospace), newest at the bottom.
2. **Tools / Inventory bar (`flex` auto, slim strip)** — **magenta**. A horizontal row of
   tool chips/icons + an inventory toggle that opens a panel listing items the player holds.
   This is the player's "hand" — visually distinct from the cyan world above it.
3. **Input controls (`flex: 1`, bottom)** — two side-by-side full-width buttons,
   `flexDirection: 'row'`, `justifyContent: 'space-between'`, both in **magenta** (player input):
   - `[ 🎤 HABLAR ]` — opens microphone / voice input.
   - `[ ⌨ ESCRIBIR ]` — opens text input (raises keyboard).

> **Interaction model clarified:** HABLAR = voice input via mic; ESCRIBIR = typed input.
> They are two input *modes* for talking to the system, not two different game actions.

### Inventory panel (invoked from the tools bar)
A magenta-bordered overlay/sheet listing held items as a monospace list with quantities,
e.g. `> EFECTIVO ........ $1,250` / `> TARJETA ........ x1`. Magenta accents, black surface.

---

## 5. Component states reference

| Component | Default | Pressed | Disabled | Active/Focused |
|-----------|---------|---------|----------|----------------|
| Primary button (cyan) | Solid cyan fill, black text | Fill at 70% | Fill at 35% | +2px outline, glow |
| Secondary button (cyan) | Cyan outline + text | Text 70% | All at 35% | 2px border + glow |
| Tool / input button (magenta) | Magenta outline + icon | 70% | 35% | 2px border + glow |
| Mic button | Magenta outline + 🎤 | — | 35% (no permission) | Pulsing magenta fill while recording |
| Log line | Cyan text, flat | — | — | — |

---

## 6. React Native build notes (for the engineering pass, not Claude Design)

- **Terminal log:** `FlatList` with the **`inverted`** prop (data reversed) — the chat-standard
  pattern; auto-sticks to bottom, handles the keyboard better than manual `scrollToEnd`.
- **Safe areas:** use `react-native-safe-area-context` (`SafeAreaView` / `useSafeAreaInsets`),
  **not** the deprecated `SafeAreaView` from `react-native`.
- **Layout split:** flex ratios (`flex: 3` / `flex: 1`), never hardcoded `height: '75%'`.
- **Text input mode:** wrap the input in `KeyboardAvoidingView` so ESCRIBIR doesn't get hidden.
- **Styling:** NativeWind for layout/spacing/typography; expect to drop to inline styles for the
  neon glow (shadow handling differs from Tailwind web — no 1:1 parity).
- **Fonts:** load JetBrains Mono via `expo-font` (Expo) or `react-native-asset` (bare RN).
- **Performance:** glow only on logo / titles / active control — never inside the FlatList rows.

---

## 7. Do NOT (anti-patterns)

- Don't request "SF Mono" by name; bundle the font.
- Don't use hardcoded percentage heights for the gameplay split.
- Don't apply neon glow to every log line.
- Don't use rapid flashing / strobe effects.
- Don't rely on color alone to convey state (pair with label/icon/border).
- Don't place tappable controls under sub-44pt or against safe-area edges.
- Don't mix cyan text on magenta fills (or vice versa) — contrast/readability drops.
