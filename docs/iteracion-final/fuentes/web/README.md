# Solución Web / PC (`fuentes/web/`) — DAGAZ

Este directorio contiene el **código fuente completo de la solución Web** de **DAGAZ**, abarcando el servidor backend en **PHP 8.4 / Laravel 13**, los microservicios multimedia en **Python / FastAPI**, la capa de presentación en **Laravel Blade + Tailwind CSS v4 + JavaScript ES / Vite 8**, la configuración de contenedores **Docker** y los scripts de ingesta vectorial.

---

## 📂 Estructura de `fuentes/web/`

| Elemento | Tecnología / Rol | Descripción |
| :--- | :--- | :--- |
| **`backend/`** | PHP 8.4 · Laravel 13 · Sanctum 4.3 | API REST `/api/v1/*`, streaming SSE, pipeline de verificación de 14 fases, Consejo Multi-Modelo (`MultiModeloHarnessService`), RAG `pgvector`, migraciones, seeders (80 fuentes) y **163 pruebas PHPUnit**. |
| **`backend/Microservicios_Python/`** | Python 3.11 · FastAPI · Uvicorn | Microservicio OCR (`:5001`, Pillow + `pytesseract`), microservicio STT (`:5002`, `SpeechRecognition`) y **4 pruebas `unittest`**. |
| **`frontend/`** | Blade SSR · Tailwind v4 · Vite 8 · Vitest 5 | Vistas accesibles WCAG 2.1 AA (`views/`), módulos JS ES (`src/js/`), estilos (`src/css/app.css`), PWA `manifest.webmanifest` y **23 pruebas Vitest**. |
| **`docker/`**, `Dockerfile`, `docker-compose.yml` | Docker multi-stage · Nginx · PHP-FPM · Supervisor | Empaquetado listo para despliegue en PaaS (Railway / Render) o local con PostgreSQL `pgvector`. |
| `ingesta_noticias_colombia.py` / `.ipynb` | Python · `sentence-transformers` | Script y notebook para extracción y vectorización batch (`vector(384)`) de medios colombianos. |

---

## 🛠️ Compilación, Ejecución y Pruebas desde Fuentes

### 1. Frontend Web (`frontend/`)

```bash
cd frontend
npm ci
npm test -- --run     # Ejecuta 23 pruebas Vitest (8 suites)
npm run build         # Compila assets estáticos en frontend/dist/
```

### 2. Backend Laravel (`backend/`)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate

# (Opcional) Compilar assets Vite integrados en Laravel:
npm ci && npm run build

# Ejecutar migraciones y semillas (tras configurar DB_CONNECTION / DB_URL en .env):
php artisan migrate --force
php artisan db:seed --force

# Pruebas unitarias y de integración (SQLite en memoria, sin dependencias externas):
php artisan test
# O directamente con PHPUnit:
php vendor/phpunit/phpunit/phpunit

# Levantar servidor local:
php artisan serve --host=0.0.0.0 --port=8000
```

> El archivo `backend/config/view.php` resuelve las vistas desde `../frontend/views` de manera relativa, por lo que `backend/` y `frontend/` conservan la misma relación de directorio dentro de `fuentes/web/`.

### 3. Microservicios Multimedia Python (`backend/Microservicios_Python/`)

```bash
cd backend/Microservicios_Python
python -m venv .venv
# Activar entorno virtual e instalar dependencias:
pip install -r requirements.txt
python -m unittest discover -s tests -v
python run_services.py   # OCR en :5001 y STT en :5002
```

### 4. Ejecución Contenerizada (Docker Compose)

```bash
docker compose up --build
```
