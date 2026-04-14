.PHONY: dev dev-backend dev-frontend test lint

dev:
	docker compose up --build

dev-backend:
	cd backend && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

dev-frontend:
	cd frontend && npm run dev

test:
	cd backend && python -m pytest tests/ -v

lint:
	cd backend && ruff check app/
	cd frontend && npx eslint src/
