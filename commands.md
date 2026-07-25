# 🐳 Docker & Docker Compose Cheatsheet — Storyverse

Quick reference guide for managing the Docker environment for **Storyverse** (including Neo4j, PostgreSQL, Backend, AI Service, and Frontend).

---

## 🚀 1. Starting Up Services

| Action | Command |
| :--- | :--- |
| **Start all services in detached mode (background)** | `docker compose up -d` |
| **Start & force rebuild of images** | `docker compose up -d --build` |
| **Start specific services** (e.g., databases only) | `docker compose up -d neo4j postgres` |
| **Start specific app service** | `docker compose up -d backend` |
| **Start in foreground (see live stdout logs)** | `docker compose up` |

---

## 🛑 2. Stopping & Bringing Down Services

| Action | Command |
| :--- | :--- |
| **Stop running containers without removing them** | `docker compose stop` |
| **Stop specific service** | `docker compose stop backend` |
| **Start stopped containers** | `docker compose start` |
| **Bring down containers & network** | `docker compose down` |
| **Bring down containers, networks & purge volumes (⚠️ Data Loss)** | `docker compose down -v` |
| **Bring down and remove orphaned containers** | `docker compose down --remove-orphans` |

---

## 🔄 3. Rebuilding & Reloading

| Action | Command |
| :--- | :--- |
| **Restart all containers** | `docker compose restart` |
| **Restart a specific container** | `docker compose restart backend` |
| **Rebuild single service image** | `docker compose build backend` |
| **Rebuild single service & restart it** | `docker compose up -d --build backend` |
| **Rebuild without using cache** | `docker compose build --no-cache` |

---

## 📜 4. Viewing Logs

| Action | Command |
| :--- | :--- |
| **Tail / Follow logs for ALL services** | `docker compose logs -f` |
| **Tail logs for a specific service** | `docker compose logs -f backend` |
| **Tail logs for multiple services** | `docker compose logs -f backend ai-service` |
| **Show last N lines of logs** | `docker compose logs --tail=100 backend` |
| **Show logs with timestamps** | `docker compose logs -f -t backend` |

---

## 📊 5. Container Status & Inspection

| Action | Command |
| :--- | :--- |
| **Check running containers & health status** | `docker compose ps` |
| **View active processes in containers** | `docker compose top` |
| **Monitor resource usage (CPU/RAM)** | `docker stats` |
| **Inspect container configuration** | `docker inspect storyverse-backend` |

---

## 🐚 6. Executing Commands inside Containers (Shell Access)

### 🔹 Service Shells

* **Backend Shell**:
  ```bash
  docker compose exec backend sh
  ```

* **Frontend Shell**:
  ```bash
  docker compose exec frontend sh
  ```

* **AI Service Shell**:
  ```bash
  docker compose exec ai-service bash
  ```

### 🔹 Database CLI Access

* **PostgreSQL CLI (`psql`)**:
  ```bash
  docker compose exec postgres psql -U storyverse -d storyverse_db
  ```

* **Neo4j Cypher Shell**:
  ```bash
  docker compose exec neo4j cypher-shell -u neo4j -p storyverse123
  ```

---

## 🧹 7. Cleanup & Hard Reset

| Action | Command |
| :--- | :--- |
| **Remove unused Docker images** | `docker image prune -f` |
| **Full cleanup (unused containers, networks, images, build cache)** | `docker system prune -a --volumes` |
| **Full fresh start for Storyverse** | `docker compose down -v && docker compose up -d --build` |

---

## 💡 Quick Tips for Storyverse Services

* **Services Overview**:
  - **Frontend**: http://localhost:3000 (`container: storyverse-frontend`)
  - **Backend**: http://localhost:4000 (`container: storyverse-backend`)
  - **AI Service**: http://localhost:8000 (`container: storyverse-ai`)
  - **Neo4j Browser**: http://localhost:7474 (`container: storyverse-neo4j`)
  - **Postgres DB**: `localhost:5432` (`container: storyverse-postgres`)
