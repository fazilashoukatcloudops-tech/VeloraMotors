# catalog-api

Express service for VeloraMotors car catalog.

## Endpoints
- GET /health - liveness
- GET /ready - readiness (DB check)
- GET /metrics - Prometheus metrics
- GET /api/cars - list cars (Redis cached)
- GET /api/cars/:slug - single car

## Local run
docker compose up --build

Then open:
- http://localhost:3001/health
- http://localhost:3001/api/cars
