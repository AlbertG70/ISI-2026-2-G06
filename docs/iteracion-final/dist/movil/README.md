# Distribuible Móvil (`dist/movil/`) — DAGAZ

Este directorio contiene la preparación distribuible de los dos clientes móviles de **DAGAZ** (Android e iOS). De acuerdo con los lineamientos de entrega, **los archivos binarios `.apk` y `.ipa` se omiten del repositorio** y se dispone de carpetas dedicadas para incrustarlos posteriormente.

---

## 📂 Estructura de `dist/movil/`

```text
dist/movil/
├── README.md                      # Este archivo guía
├── binarios/                      # Espacio reservado para incrustar los instaladores compilados luego
│   ├── README.md
│   ├── android/                   # Colocar aquí DAGAZ.apk
│   └── ios/                       # Colocar aquí DAGAZ.ipa
├── capacitor-hibrido/             # Proyecto Capacitor 6 preparado con assets web compilados (www/ y android/assets/public/)
└── react-native-expo/             # Proyecto React Native + Expo SDK 58 listo para compilación APK/IPA o Expo Go
```

---

## 📦 Dónde Incrustar los Binarios Posteriormente

1. **Android (`DAGAZ.apk`):**
   - Carpeta destino: [`binarios/android/`](binarios/android/README.md)
   - Generación automatizada: Workflow `.github/workflows/build-android-apk.yml` (artefacto `DAGAZ-Android-APK`) o compilación Gradle local en `capacitor-hibrido/android/`.
2. **iOS (`DAGAZ.ipa`):**
   - Carpeta destino: [`binarios/ios/`](binarios/ios/README.md)
   - Generación automatizada: Workflow `.github/workflows/build-ios-ipa.yml` en `macos-latest` (artefacto `DAGAZ-iOS-Sideloadly-IPA` para instalación vía Sideloadly) o `eas build --platform ios`.

---

## ▶️ Prueba Rápida sin Binario Compilado (Expo Go)

```powershell
cd react-native-expo
npm ci
copy .env.example .env   # Ajustar EXPO_PUBLIC_API_URL a la IP local del backend Laravel
npx expo start
```
