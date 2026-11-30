# Código Fuente (`fuentes/`) — DAGAZ

Esta carpeta agrupa el **código fuente limpio y completo** de la solución **DAGAZ**, clasificado explícitamente por plataforma en dos directorios independientes (**Web** y **Móvil**), omitiendo carpetas pesadas de dependencias (`node_modules/`, `vendor/`), archivos locales de credenciales (`.env`) y binarios compilados.

---

## 📂 Organización por Plataforma

```text
fuentes/
├── README.md                      # Este índice general de código fuente
├── web/                           # Solución Web / PC (Backend + Frontend + Microservicios + Docker)
│   ├── README.md                  # Instrucciones de instalación, compilación y pruebas Web
│   ├── backend/                   # API REST & SSR Laravel 13 (PHP 8.4) + Microservicios_Python (FastAPI)
│   ├── frontend/                  # Interfaz accesible WCAG 2.1 AA (Blade, Tailwind CSS v4, JS ES, Vite 8, Vitest)
│   ├── docker/                    # Configuración Nginx, PHP-FPM, Supervisor y PostgreSQL
│   ├── Dockerfile                 # Imagen multi-stage lista para producción / PaaS
│   ├── docker-compose.yml         # Orquestación local Web + PostgreSQL pgvector
│   ├── .dockerignore
│   ├── ingesta_noticias_colombia.py     # Scraper y vectorizador batch hacia pgvector
│   └── ingesta_noticias_colombia.ipynb  # Notebook de ingesta vectorial
└── movil/                         # Solución Móvil Multiplataforma (Android / iOS)
    ├── README.md                  # Instrucciones de ambas aplicaciones móviles
    ├── capacitor-hibrido/         # Contenedor híbrido Android / iOS (Capacitor 6 — com.isicorp.dagaz)
    └── react-native-expo/         # App móvil nativa iOS / Android (React Native 0.88.1 + Expo SDK 58)
```

---

## 🧭 Guías Específicas por Plataforma

- 🌐 **[Solución Web / PC (`web/`)](web/README.md)** — Backend Laravel 13, adaptadores LLM (OpenAI/OpenRouter, Gemini, Local), Consejo Multi-Modelo, streaming SSE, búsqueda semántica `pgvector`, microservicios FastAPI (OCR `:5001` y STT `:5002`) y frontend Blade/Vite.
- 📱 **[Solución Móvil (`movil/`)](movil/README.md)** — Contenedor híbrido Capacitor 6 y aplicación nativa React Native + Expo SDK 58 optimizada para adultos (+40 años) con selector `A / A+`.

---

## 🔗 Relación con la Carpeta `dist/`

Los artefactos compilados de producción (`frontend/dist/`, `backend/public/build/`), el empaquetado web organizado para despliegue inmediato en PC/Docker y los proyectos móviles preparados para empaquetado se encuentran en [`../dist/`](../dist/README.md).
