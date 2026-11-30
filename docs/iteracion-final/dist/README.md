# Distribuibles (`dist/`) — DAGAZ (Web / PC y Móvil)

Esta carpeta contiene los **paquetes distribuibles organizados** de ambas soluciones del ecosistema **DAGAZ**, omitiendo intencionalmente los binarios `.apk` y `.ipa` (los cuales cuentan con rutas dedicadas dentro de `movil/binarios/` para ser incrustados posteriormente).

---

## 📦 Contenido de `dist/`

```text
dist/
├── README.md                      # Este archivo guía de distribución
├── web/                           # Distribuible PC / Servidor Web (PHP Laravel + Vite build + Python + Docker)
│   ├── README.md                  # Instrucciones paso a paso de puesta en marcha en PC y Docker
│   ├── backend/                   # Scriptlets PHP Laravel 13 organizados + public/build/ (assets Vite compilados)
│   ├── frontend/                  # Bundle estático compilado (frontend/dist/) + vistas Blade (frontend/views/)
│   ├── docker/                    # Nginx, PHP-FPM, Supervisor y PostgreSQL init
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── .dockerignore
│   ├── ingesta_noticias_colombia.py
│   └── ingesta_noticias_colombia.ipynb
└── movil/                         # Distribuible Móvil organizado (SIN .apk ni .ipa)
    ├── README.md                  # Guía de empaquetado móvil e incrustación posterior de .apk/.ipa
    ├── binarios/                  # Ubicación reservada para incrustar los instaladores compilados
    │   ├── android/               # Colocar aquí DAGAZ.apk
    │   └── ios/                   # Colocar aquí DAGAZ.ipa
    ├── capacitor-hibrido/         # Proyecto Capacitor 6 con assets web compilados (www/ y android/assets/public/)
    └── react-native-expo/         # Proyecto Expo SDK 58 listo para build / Expo Go
```

---

## 🖥️ Solución PC / Web (`web/`)
Consulte [**`web/README.md`**](web/README.md). Incluye tanto la aplicación PHP/Laravel completa y organizada (con los archivos compilados en `backend/public/build/` y `frontend/dist/`) como la definición lista de **Docker / Docker Compose** para ejecutar en cualquier PC o servidor PaaS manteniendo intactas todas las rutas relativas (`../frontend/views`).

## 📱 Solución Móvil (`movil/`)
Consulte [**`movil/README.md`**](movil/README.md). Se omiten los archivos `.apk` y `.ipa` por requerimiento de entrega; cuando se generen mediante GitHub Actions o compilación local, deben depositarse en:
- `movil/binarios/android/DAGAZ.apk`
- `movil/binarios/ios/DAGAZ.ipa`
