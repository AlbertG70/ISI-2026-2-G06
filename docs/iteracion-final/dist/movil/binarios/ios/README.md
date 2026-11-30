# Paquete iOS (`.ipa`)

> Espacio reservado para incrustar posteriormente el archivo **`DAGAZ.ipa`** 

## Cómo generar e incrustar `DAGAZ.ipa`
1. Desde GitHub Actions, ejecute el workflow **Build iOS IPA (Sideloadly)** (`.github/workflows/build-ios-ipa.yml` sobre `macos-latest`) y descargue el artefacto **`DAGAZ-iOS-Sideloadly-IPA`**.
2. O utilice Expo EAS (`eas build --platform ios --profile preview`) desde `../react-native-expo/`.
3. Copie el archivo resultante **`DAGAZ.ipa`** en esta carpeta (`dist/movil/binarios/ios/DAGAZ.ipa`).
