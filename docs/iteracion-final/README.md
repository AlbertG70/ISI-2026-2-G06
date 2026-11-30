# Iteración Final — Entrega Consolidada DAGAZ (`v1.5.1`)

Esta carpeta contiene la estructura formal de entrega final de la plataforma **DAGAZ** (*Sistema Multicanal de Detección de Desinformación y Verificación de Contenidos*), organizada para evaluación técnica, despliegue en PC/servidor y empaquetado móvil.

---

## 📁 Estructura de la Carpeta `docs/iteracion-final/`

```text
docs/iteracion-final/
├── README.md                  # Este archivo índice de evaluación y entrega final
├── BD/                        # Esquema oficial de la base de datos (.sql)
│   ├── README.md              # Guía de inicialización PostgreSQL 18 + pgvector / Docker
│   ├── Raiden.sql             # Script DDL completo (10 tablas + semillas de 80 fuentes IFCN)
│   └── init-pgvector.sql      # Activación de extensión pgvector para contenedores Docker
├── fuentes/                   # Código fuente completo organizado por plataforma (sin vendor/node_modules)
│   ├── README.md              # Guía general de las soluciones Web y Móvil
│   ├── web/                   # Solución Web / PC (Laravel 13 PHP + FastAPI Python + Blade/Vite + Docker)
│   └── movil/                 # Solución Móvil (Capacitor 6 híbrido + React Native Expo SDK 58)
├── docs/                      # Documentación consolidada, sin duplicados, en carpetas temáticas abstractas
│   ├── README.md              # Índice maestro y manual rápido de instrucciones
│   ├── Manuales/              # Manuales de usuario (+40), administrador, despliegue y socios M2M
│   ├── Documentacion_Cambios/ # Changelog, historial, backlog, plan, sprints, Gantt, presupuesto y cierre
│   ├── Arquitectura_y_Diseno/ # Contexto, casos de uso, arquitectura, backend y diccionario BD
│   ├── Diagramas_y_Mockups/   # Diagrama de clases, secuencias (DSS) y 10 mockups vectoriales (.svg)
│   └── Calidad_y_Evaluacion/  # Benchmark 500 afirmaciones, auditoría de sesgo y matriz QA
└── dist/                      # Distribuibles organizados para PC/Web y Móvil (sin archivos .apk/.ipa)
    ├── README.md              # Guía de distribución PC/Web y preparación móvil
    ├── web/                   # Paquete Web / PC listo para ejecución (PHP/Laravel + build Vite + Python + Docker)
    └── movil/                 # Paquete Móvil preparado + espacio dedicado en binarios/ para .apk y .ipa
```

---

## 🧭 Acceso Rápido para Evaluación Final

| Carpeta | Contenido Principal | Guía / Punto de Entrada |
| :--- | :--- | :--- |
| **`BD/`** | Esquema SQL (`Raiden.sql` + `init-pgvector.sql`) con 10 tablas, soporte vectorial `vector(384)` y 80 fuentes semilla | [`BD/README.md`](BD/README.md) |
| **`fuentes/`** | Código fuente completo separado en **`web/`** (PHP/Laravel, Python OCR/STT, Vite/Tailwind, Docker) y **`movil/`** (Capacitor 6 + Expo SDK 58) | [`fuentes/README.md`](fuentes/README.md) |
| **`docs/`** | Manual rápido de instrucciones, manuales de usuario (+40), administrador y despliegue, documentación de cambios, arquitectura, diagramas `.svg`/`.md` y QA | [`docs/README.md`](docs/README.md) |
| **`dist/`** | Distribuible Web/PC organizado con assets compilados (`frontend/dist`, `backend/public/build`) y paquete Móvil preparado (omitiendo `.apk`/`.ipa` para incrustar luego) | [`dist/README.md`](dist/README.md) |

---

## 📌 Documentos Principales de Entrega

- 📖 [**Manual de Usuario para Adultos (+40 años)**](docs/Manuales/Manual_Usuario_Adultos.md) — Uso ciudadano accesible WCAG 2.1 AA, selector `A / A+` y Ley 1581 de 2012.
- 🧑‍⚖️ [**Manual de Administrador y Revisor Humano**](docs/Manuales/Manual_Administrador_Revisor.md) — Intervención editorial (`REQ-13`), moderación, Circuit Breaker y auditoría forense (`REQ-25`).
- 🛠️ [**Manual de Despliegue e Infraestructura**](docs/Manuales/Manual_Despliegue_Infraestructura.md) — Topología Neon `pgvector`, Laravel 13, Docker multi-stage, FastAPI Python, CI/CD y clientes móviles.
- 🤝 [**Onboarding de Redacciones Socias (`REQ-26`)**](docs/Manuales/Onboarding_Redacciones_Socias_REQ26.md) — Especificación M2M `/api/v1/public/*` con `X-API-KEY` y `ClaimReview`.
- 📑 [**Documentación Consolidada de la Iteración Final**](docs/Documentacion_Cambios/Documentacion_Consolidada_Iteracion_Final.md) — Memoria técnica completa (`REQ-01`..`REQ-35`) y matriz QA.
- 📊 [**Evaluación Benchmark 500 Afirmaciones y Auditoría de Sesgo**](docs/Calidad_y_Evaluacion/Evaluacion_Benchmark_500_Afirmaciones_y_Auditoria_Sesgo.md) — Resultados empíricos ($\kappa = 0{,}794$, Precisión $84{,}6\%$, Recall $81{,}2\%$, $\chi^2\ p = 0{,}711$).
- 🏁 [**Retrospectiva Final y Acta de Traspaso (`REQ-28`)**](docs/Documentacion_Cambios/Retrospectiva_Final_y_Acta_Traspaso_REQ28.md) — Balance Scrum, lecciones aprendidas y entrega formal.

---

## ⚙️ Estado de Calidad y Automatización

- **Pipelines CI/CD:** [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml), [`.github/workflows/build-android-apk.yml`](../../.github/workflows/build-android-apk.yml) y [`.github/workflows/build-ios-ipa.yml`](../../.github/workflows/build-ios-ipa.yml).
- **Suites de Pruebas:** `163` pruebas backend PHPUnit (`2.464` aserciones documentadas en `19` archivos), `23` pruebas frontend Vitest (`8` suites) y `4` pruebas Python `unittest` (`190` pruebas totales).

---

## 👥 Integrantes del Proyecto

| Integrante | Código | Rol |
| :--- | :---: | :--- |
| **Alberto Mario Galvis Echeverria** | `0222410070` | Analista de Requerimientos / Desarrollador FullStack |
| **Camilo Isaac Acevedo Rueda** | `0222410049` | Analista de Calidad (QA) / Desarrollador FullStack |
