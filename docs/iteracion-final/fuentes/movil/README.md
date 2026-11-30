# Solución Móvil (`fuentes/movil/`) — DAGAZ

Este directorio contiene el **código fuente completo de la solución Móvil** de **DAGAZ** para Android e iOS, estructurado en sus dos implementaciones complementarias (omitiendo `node_modules/`, cachés de Gradle/Xcode y binarios `.apk`/`.ipa`).

---

## 📂 Proyectos Móviles Incluidos

### 1. [`capacitor-hibrido/`](capacitor-hibrido/) — Contenedor Híbrido Android / iOS (Capacitor 6)
- **ID de aplicación:** `com.isicorp.dagaz`
- **Tecnología:** `@capacitor/core`, `@capacitor/android`, `@capacitor/ios`, `@capacitor/cli` (`^6.0.0`).
- **Contenido:** Proyectos nativos `android/` (Gradle, `MainActivity.java`, `AndroidManifest.xml`, iconos y splash) e `ios/` (Xcode, `Info.plist`, `AppIcon.appiconset`), configuración `capacitor.config.json` y script de iconos `scripts/generate_icons.ps1`.
- **Sincronización con la Web compilada:**
  ```bash
  # Requiere haber compilado frontend/dist previamente
  cd capacitor-hibrido
  npm ci
  npx cap sync android
  ```
- **Guía del módulo:** [`capacitor-hibrido/README.md`](capacitor-hibrido/README.md).

### 2. [`react-native-expo/`](react-native-expo/) — App Nativa Multiplataforma (React Native + Expo SDK 58)
- **Tecnología:** React Native `0.88.1`, React `19.3.0`, Expo SDK `58` (`~58.0.23`), React Navigation, `AsyncStorage`, `expo-image-picker`.
- **Contenido:** Punto de entrada (`App.js`, `index.js`), configuración (`app.json`, `eas.json`, `.env.example`), tema WCAG 2.1 AA (`src/theme/colors.js`), contextos (`AuthContext.js`, `ThemeContext.js` con selector `A / A+`), cliente REST (`src/services/api.js`), componentes (`Header.js`, `CircularGauge.js`, `VerdictBadge.js`) y 5 pantallas (`VerificarScreen.js`, `ResultadoScreen.js`, `FuentesScreen.js`, `HistorialScreen.js`, `PerfilScreen.js`).
- **Ejecución local en dispositivo físico con Expo Go:**
  ```bash
  cd react-native-expo
  npm ci
  cp .env.example .env   # Configurar EXPO_PUBLIC_API_URL hacia la IP del backend Laravel
  npx expo start
  ```
- **Guía del módulo:** [`react-native-expo/README.md`](react-native-expo/README.md).
