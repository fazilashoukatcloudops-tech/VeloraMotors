# booking-api

Handles test-drive bookings and car reservations.

## Endpoints (need header `x-user-id: <userId>`)
- POST /api/bookings/test-drives  { car_slug, showroom, slot }
- POST /api/bookings/reservations { car_slug, token_amount }
- GET  /api/bookings/me
- GET  /health, /ready, /metrics
