# Base de Datos (`BD/`) — Esquema SQL de DAGAZ

Esta carpeta contiene los scripts `.sql` oficiales de la solución **DAGAZ**, diseñados para **PostgreSQL 18 con extensión `pgvector`** (despliegue primario en Neon.tech Serverless) y compatibles con inicialización en Docker Compose.

---

## 📄 Archivos Incluidos

| Archivo | Propósito | Descripción |
| :--- | :--- | :--- |
| [**`Raiden.sql`**](Raiden.sql) | **Esquema DDL Principal + Semillas** | Crea la extensión `vector`, las **10 tablas relacionales y vectoriales** (`usuarios`, `fuentes`, `documentos` con `vector(384)`, `contenidos`, `procesos_verificacion`, `veredictos`, `veredicto_fuentes`, `notas`, `historial`, `logs_comunicador_api`), restricciones `CHECK`, índices B-Tree y las **80 fuentes iniciales** del Grafo de Credibilidad (`REQ-20`). |
| [**`init-pgvector.sql`**](init-pgvector.sql) | **Inicializador Docker (`pgvector`)** | Script de arranque para el contenedor PostgreSQL (`CREATE EXTENSION IF NOT EXISTS vector;`) utilizado en `docker-compose.yml`. |

> **Nota sobre migraciones de aplicación:** Además del script DDL directo `Raiden.sql`, las migraciones incrementales de Laravel (incluyendo la tabla `personal_access_tokens` adaptada con `tokenable_id` tipo `UUID` para Sanctum) se encuentran en [`../fuentes/web/backend/database/migrations/`](../fuentes/web/backend/database/migrations/).

---

## 🚀 Instrucciones de Carga del Esquema SQL

### Opción 1: PostgreSQL / Neon.tech (`psql`)

```bash
psql "postgresql://USUARIO:CONTRASEÑA@HOST/BASE_DE_DATOS?sslmode=require" -f Raiden.sql
```

### Opción 2: PostgreSQL Local

```bash
createdb -U postgres dagaz
psql -U postgres -d dagaz -f init-pgvector.sql
psql -U postgres -d dagaz -f Raiden.sql
```

### Opción 3: Vía Migraciones y Seeders de Laravel (Desarrollo / Docker)

Desde la carpeta del backend (`../fuentes/web/backend/` o `../dist/web/backend/`):

```bash
php artisan migrate --force
php artisan db:seed --force
```

---

## 📚 Documentación Complementaria de Base de Datos

- [**Documentación Técnica y Diccionario de Datos (`Base_de_Datos_Raiden.md`)**](../docs/Arquitectura_y_Diseno/Base_de_Datos_Raiden.md)
- [**Diagrama Entidad-Relación Mermaid (`Diagrama_ER.md`)**](../docs/Arquitectura_y_Diseno/Diagrama_ER.md)
