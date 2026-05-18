.PHONY: up down build logs seed restart clean

up:
	docker compose up -d

down:
	docker compose down

build:
	docker compose build

logs:
	docker compose logs -f

seed:
	docker compose exec user-service pnpm run seed
	docker compose exec course-service python -m scripts.seed

restart:
	docker compose restart

clean: down
	docker system prune -f
	pnpm -r run clean
