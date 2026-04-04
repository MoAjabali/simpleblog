# Simple Blog Project (Hybrid PHP & Next.js)

A professional, full-stack blog application featuring a high-performance **PHP 8.3** backend and a modern **Next.js 15** frontend. This project is fully containerized using **Docker** and orchestrated with **Nginx** acting as a unified entry point and reverse proxy.

---

## 🏗️ Architecture Overview

The application is split into two main services, unified by an Nginx reverse proxy to eliminate CORS issues and provide a seamless routing experience:

- **Frontend (`/client`)**: A Next.js application using React. It leverages **Standalone Output Mode** in production for a lightweight, secure container image (approx. 100MB).
- **Backend (`/server`)**: A pure PHP 8.3 implementation with a custom Router/Kernel. It uses **Apache** with `mod_rewrite` to handle dynamic routing without the need for heavy frameworks.
- **Database (`MySQL 8.0`)**: A primary relational database managed via Docker volumes for persistence.
- **Reverse Proxy (`Nginx`)**: Routes all `/api` traffic to the PHP backend and all other traffic to the Next.js frontend.

---

## 🚀 Getting Started (Docker)

The easiest way to run the project is using Docker. We provide two configurations: **Development** and **Production**.

### 1. Environment Configuration

Before building, ensure you have the correct `.env` files in the root directory:

- `.env.development` (for local development)
- `.env.production` (for production deployment)

### 2. Building and Starting

#### Production Mode (Optimized)

This build uses multi-stage Dockerfiles and Nginx for maximum performance.

```bash
# Build and start in the background
docker compose -f docker-compose.prod.yml up --build -d
```

#### Development Mode (Hot-Reloading)

This build mounts your local files so you can see changes in real-time.

```bash
# Start in development mode
docker compose up --build
```

### 3. Turning the Project Off

To stop all services and remove the containers:

```bash
# For Production
docker compose -f docker-compose.prod.yml down

# For Development
docker compose down
```

---

## 🛠️ Management & Maintenance

### Database Migrations

The backend service automatically runs migrations on startup via `entrypoint.sh`. If you need to run them manually:

```bash
docker exec -it backend php migrate.php
```

### Viewing Logs

To debug any service issues:

```bash
docker compose -f docker-compose.prod.yml logs -f [service_name]
# services: frontend, backend, db, nginx
```

### Common Build Troubleshooting

- **Permission Errors**: If you encounter `EACCES` errors locally after running Docker, clear the build cache:
  ```bash
  sudo rm -rf client/.next
  ```
- **Connection Errors (SSG)**: During the Next.js build, we've implemented a `try...catch` in `sitemap.js` so it won't crash if the backend service isn't reachable at that exact moment.

---

## ⚙️ Key Optimizations Implemented

- **Next.js Standalone**: Drastically reduces deployment image size by only including the files needed for production.
- **Multi-Stage Builds**: Prevents development dependencies from bloating your production images.
- **Nginx Caching**: Static assets are served directly by Nginx, offloading work from the Node.js server.
- **Security Headers**: Production Nginx is pre-configured with `X-Frame-Options`, `X-Content-Type-Options`, and `Referrer-Policy`.
- **Non-Root Users**: The containers run as a dedicated `nextjs` and `www-data` users respectively for enhanced security.

---

Developed by [MoAjabali](https://github.com/MoAjabali)
