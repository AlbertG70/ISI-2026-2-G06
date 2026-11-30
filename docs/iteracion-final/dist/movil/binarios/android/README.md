# Instalador Android (`.apk`)

> Espacio reservado para incrustar posteriormente el archivo **`DAGAZ.apk`** 

## Cómo generar e incrustar `DAGAZ.apk`
1. Desde GitHub Actions, ejecute el workflow **Build Android APK (Expo / React Native)** (`.github/workflows/build-android-apk.yml`) y descargue el artefacto **`DAGAZ-Android-APK`**.
2. O desde `../capacitor-hibrido/android/`, compile con `./gradlew assembleRelease` (requiere Android SDK y Java 17/21).
3. Copie el archivo resultante **`DAGAZ.apk`** en esta carpeta (`dist/movil/binarios/android/DAGAZ.apk`).
