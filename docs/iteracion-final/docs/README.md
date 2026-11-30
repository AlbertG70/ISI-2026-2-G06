# Documentación Consolidada (`docs/`) — DAGAZ

Esta carpeta centraliza toda la documentación técnica, funcional, de gestión de cambios, diseño y calidad del sistema **DAGAZ**, organizada de forma única y sin duplicados por áreas temáticas abstractas.

---

## 📂 Estructura de `docs/`

```text
docs/
├── README.md                              # Este índice y guía rápida de instrucciones
├── Manuales/                              # Manuales de uso, administración, despliegue e integración
│   ├── Manual_Usuario_Adultos.md          # Guía ciudadana (+40 años, WCAG 2.1 AA, Ley 1581)
│   ├── Manual_Administrador_Revisor.md    # Protocolo de intervención editorial (REQ-13) y auditoría
│   ├── Manual_Despliegue_Infraestructura.md # Despliegue Neon pgvector, Laravel 13, Docker, FastAPI y móvil
│   └── Onboarding_Redacciones_Socias_REQ26.md # Especificación M2M /api/v1/public/* y ClaimReview
├── Documentacion_Cambios/                 # Gestión, versionado, backlog, sprints, cronograma y cierre
│   ├── CHANGELOG.md                       # Registro histórico Keep a Changelog (v0.0.1 → v1.5.1)
│   ├── Historial_de_Control.md            # Bitácora maestra de decisiones técnicas
│   ├── Backlog_del_Proyecto.md            # Product Backlog completo (REQ-01..37 + ACT-01..11)
│   ├── Plan_Gestion_Desarrollo_Implementacion.md # Plan ágil Backend-First por Sprints
│   ├── Sprint_Backlog_Realizados.md       # Trazabilidad ejecutada Sprint 1–8 + Post-MVP
│   ├── Diagrama_de_Gantt.md               # Cronograma de 16 semanas y ruta crítica
│   ├── Presupuesto_de_Desarrollo.md       # Estimación presupuestal técnica 2026 ($61.309.500 COP)
│   ├── Documentacion_Consolidada_Iteracion_Final.md # Memoria técnica consolidada final (v1.5.1)
│   └── Retrospectiva_Final_y_Acta_Traspaso_REQ28.md # Balance Scrum y acta formal de traspaso
├── Arquitectura_y_Diseno/                 # Contexto, metodología, casos de uso, arquitectura y BD
│   ├── 00_MASTER_CONTEXT_DAGAZ.md         # Contexto maestro técnico unificado
│   ├── 01_Contexto_y_Metodologia_Dagaz.md # Problemática, objetivos y adopción de Scrum
│   ├── 02_Especificacion_Casos_de_Uso.md  # Fichas completas CU01–CU07
│   ├── 03_Arquitectura_y_Diseno_Software.md # Arquitectura modular, adaptadores y patrones
│   ├── 05_Presentacion_Ejecutiva_Proyecto_DAGAZ.md # Presentación ejecutiva de la plataforma
│   ├── Documentacion_Funcional_Tecnica_Backend.md # Pipeline de 14 fases, Multi-Modelo y API REST
│   ├── Base_de_Datos_Raiden.md            # Diccionario de datos de las 10 tablas y estrategia pgvector
│   └── Diagrama_ER.md                     # Diagrama Entidad-Relación en Mermaid
├── Diagramas_y_Mockups/                   # Modelado UML y prototipos vectoriales (.svg)
│   ├── Diagrama_Clases_Diseno.md          # Diagrama de clases de diseño (DCD)
│   ├── Mockups_Baja_Fidelidad.md          # Especificación de 10 interfaces accesibles
│   ├── Mockups_SVG/                       # 10 prototipos vectoriales IF-01..IF-10 (.svg)
│   ├── DSS_Caja_Gris/                     # 7 diagramas de secuencia caja gris (CU01–CU07)
│   └── DSS_Caja_Negra/                    # 7 diagramas de secuencia caja negra (CU01–CU07)
└── Calidad_y_Evaluacion/                  # Aseguramiento QA, benchmark y auditoría de sesgo
    ├── Evaluacion_Benchmark_500_Afirmaciones_y_Auditoria_Sesgo.md
    └── Matriz_Pruebas_QA.md               # Cobertura consolidada (163 PHPUnit + 23 Vitest + 4 Python)
```

---

## ⚡ Pequeño Manual de Instrucciones (Arranque Rápido)

1. **Base de datos:** Cargue [`../BD/Raiden.sql`](../BD/Raiden.sql) en PostgreSQL 18 con extensión `pgvector` (detalles en [`../BD/README.md`](../BD/README.md)).
2. **Solución Web / PC:** Desde [`../dist/web/`](../dist/web/README.md), ejecute `docker compose up --build` o levante el backend Laravel en `backend/` con `composer install --no-dev`, `cp .env.example .env`, `php artisan key:generate`, `php artisan migrate --seed` y `php artisan serve --host=127.0.0.1 --port=8000` (con assets ya compilados en `public/build/`).
3. **Microservicios OCR / STT (Opcional multimedia):** Desde `backend/Microservicios_Python/`, instale `requirements.txt` y ejecute `python run_services.py` (`:5001` OCR y `:5002` STT).
4. **Solución Móvil:** Desde [`../fuentes/movil/react-native-expo/`](../fuentes/movil/react-native-expo/), ejecute `npm ci` y `npx expo start`, o consulte [`../dist/movil/README.md`](../dist/movil/README.md).

---

## 🧭 Índice por Categoría

### 1. [`Manuales/`](Manuales/Manual_Usuario_Adultos.md)
- [**Manual de Usuario para Adultos (+40 años)**](Manuales/Manual_Usuario_Adultos.md)
- [**Manual de Administrador y Revisor Humano**](Manuales/Manual_Administrador_Revisor.md)
- [**Manual de Despliegue e Infraestructura**](Manuales/Manual_Despliegue_Infraestructura.md)
- [**Onboarding de Redacciones Socias (`REQ-26`)**](Manuales/Onboarding_Redacciones_Socias_REQ26.md)

### 2. [`Documentacion_Cambios/`](Documentacion_Cambios/CHANGELOG.md)
- [**Changelog del Proyecto**](Documentacion_Cambios/CHANGELOG.md)
- [**Historial de Control**](Documentacion_Cambios/Historial_de_Control.md)
- [**Backlog del Proyecto (`REQ-01`..`REQ-37`)**](Documentacion_Cambios/Backlog_del_Proyecto.md)
- [**Plan de Gestión, Desarrollo e Implementación**](Documentacion_Cambios/Plan_Gestion_Desarrollo_Implementacion.md)
- [**Sprint Backlogs Realizados**](Documentacion_Cambios/Sprint_Backlog_Realizados.md)
- [**Diagrama de Gantt**](Documentacion_Cambios/Diagrama_de_Gantt.md)
- [**Presupuesto de Desarrollo**](Documentacion_Cambios/Presupuesto_de_Desarrollo.md)
- [**Documentación Consolidada Final**](Documentacion_Cambios/Documentacion_Consolidada_Iteracion_Final.md)
- [**Retrospectiva Final y Acta de Traspaso (`REQ-28`)**](Documentacion_Cambios/Retrospectiva_Final_y_Acta_Traspaso_REQ28.md)

### 3. [`Arquitectura_y_Diseno/`](Arquitectura_y_Diseno/00_MASTER_CONTEXT_DAGAZ.md)
- [**Contexto Maestro (`00_MASTER_CONTEXT_DAGAZ`)**](Arquitectura_y_Diseno/00_MASTER_CONTEXT_DAGAZ.md)
- [**Contexto y Metodología (`01_Contexto_y_Metodologia_Dagaz`)**](Arquitectura_y_Diseno/01_Contexto_y_Metodologia_Dagaz.md)
- [**Especificación de Casos de Uso (`CU01`–`CU07`)**](Arquitectura_y_Diseno/02_Especificacion_Casos_de_Uso.md)
- [**Arquitectura y Diseño de Software**](Arquitectura_y_Diseno/03_Arquitectura_y_Diseno_Software.md)
- [**Presentación Ejecutiva del Proyecto**](Arquitectura_y_Diseno/05_Presentacion_Ejecutiva_Proyecto_DAGAZ.md)
- [**Documentación Funcional y Técnica del Backend**](Arquitectura_y_Diseno/Documentacion_Funcional_Tecnica_Backend.md)
- [**Base de Datos Raiden (`Documentacion-Raiden`)**](Arquitectura_y_Diseno/Base_de_Datos_Raiden.md) · [**Diagrama ER**](Arquitectura_y_Diseno/Diagrama_ER.md)

### 4. [`Diagramas_y_Mockups/`](Diagramas_y_Mockups/Diagrama_Clases_Diseno.md)
- [**Diagrama de Clases de Diseño**](Diagramas_y_Mockups/Diagrama_Clases_Diseno.md)
- [**Mockups de Baja Fidelidad (`IF-01`..`IF-10`)**](Diagramas_y_Mockups/Mockups_Baja_Fidelidad.md) + 10 archivos vectoriales en `Mockups_SVG/`
- **Diagramas de Secuencia del Sistema:** `DSS_Caja_Gris/` (7 archivos `.md`) y `DSS_Caja_Negra/` (7 archivos `.md`)

### 5. [`Calidad_y_Evaluacion/`](Calidad_y_Evaluacion/Evaluacion_Benchmark_500_Afirmaciones_y_Auditoria_Sesgo.md)
- [**Evaluación Benchmark 500 Afirmaciones y Auditoría de Sesgo**](Calidad_y_Evaluacion/Evaluacion_Benchmark_500_Afirmaciones_y_Auditoria_Sesgo.md)
- [**Matriz de Pruebas Automatizadas (QA)**](Calidad_y_Evaluacion/Matriz_Pruebas_QA.md)
