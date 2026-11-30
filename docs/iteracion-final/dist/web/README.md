# Distribuible Web / PC (`dist/web/`) — DAGAZ

Este directorio contiene la **distribución completa y organizada para PC / Servidor Web** de **DAGAZ** (aplicación PHP 8.4 / Laravel 13, microservicios Python OCR/STT, compilado estático Vite 8 / Tailwind CSS v4 y pila Docker multi-stage).

---

## 📂 Organización del Paquete PC / Web

```text
dist/web/
├── README.md                      # Esta guía de ejecución en PC / Servidor
├── backend/                       # Núcleo PHP Laravel 13 + public/build/ (assets Vite compilados) + Microservicios_Python/
├── frontend/
│   ├── dist/                      # Compilado estático de producción (index.html, manifest.webmanifest, assets/)
│   ├── views/                     # Plantillas Blade resueltas automáticamente por backend/config/view.php (../frontend/views)
│   ├── public/                    # Manifiesto PWA y recursos públicos
│   └── src/                       # Módulos fuente CSS/JS (para reconstrucción en Dockerfile)
├── docker/                        # Configuraciones Nginx, PHP-FPM, Supervisor y PostgreSQL pgvector
├── Dockerfile                     # Construcción multi-stage lista para producción
├── docker-compose.yml             # Orquestación directa App + PostgreSQL pgvector en PC
├── .dockerignore
├── ingesta_noticias_colombia.py     # Pipeline Python de vectorización batch
└── ingesta_noticias_colombia.ipynb
```

> **Estructura preservada para PC:** `backend/config/view.php` apunta a `base_path('../frontend/views')` y `Dockerfile` espera `backend/`, `frontend/` y `docker/` en el mismo nivel. Por ello, tanto la ejecución directa con PHP en PC como `docker compose up --build` funcionan sin ajustes adicionales.

---

## 🚀 Cómo Ejecutar en PC (3 Modalidades)

### Modalidad 1: Ejecución Local Directa con PHP (Sin Docker)

**Requisitos en PC:** PHP `8.3` / `8.4` (con `pdo_pgsql` o `sqlite3`/`pdo_mysql`, `mbstring`, `openssl`, `curl`), Composer `2.x`.

```powershell
cd backend
composer install --no-dev --optimize-autoloader
copy .env.example .env
php artisan key:generate
# Configurar DB_CONNECTION / DB_URL en .env (o usar ../../BD/Raiden.sql en PostgreSQL)
php artisan migrate --force
php artisan db:seed --force
php artisan serve --host=127.0.0.1 --port=8000
```

Abrir en el navegador: **`http://127.0.0.1:8000`** *(ya cuenta con los assets CSS/JS compilados en `backend/public/build/`)*.

> **Alternativa rápida sin Composer (API demostrativa standalone):**
> ```powershell
> cd backend
> php -S 127.0.0.1:8000 api_server.php
> ```

### Modalidad 2: Contenedor Completo en PC con Docker Compose

**Requisitos en PC:** Docker Desktop / Docker Engine.

```powershell
docker compose up --build
```

Levanta automáticamente el contenedor PostgreSQL con `pgvector` y la aplicación **DAGAZ** (Nginx + PHP-FPM 8.4) en **`http://localhost:8000`**, ejecutando migraciones y semillas iniciales.

### Modalidad 3: Microservicios Multimedia Python (Opcional para OCR / Audio)

```powershell
cd backend\Microservicios_Python
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python run_services.py
# → OCR en http://127.0.0.1:5001 y STT en http://127.0.0.1:5002
```

---

## 🌐 Distribuible Estático Frontend (`frontend/dist/`)

La carpeta [`frontend/dist/`](frontend/dist/) contiene el paquete web estático compilado por Vite 8 (`index.html`, `manifest.webmanifest`, `.vite/manifest.json` y `assets/`), listo para ser servido por Nginx/Apache o empaquetado dentro del contenedor móvil híbrido.
