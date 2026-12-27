# VeloraMotors

[![CI](https://github.com/fazilashoukatcloudops-tech/VeloraMotors/actions/workflows/ci.yml/badge.svg)](https://github.com/fazilashoukatcloudops-tech/VeloraMotors/actions/workflows/ci.yml)
[![Publish Docker images](https://github.com/fazilashoukatcloudops-tech/VeloraMotors/actions/workflows/docker-publish.yml/badge.svg)](https://github.com/fazilashoukatcloudops-tech/VeloraMotors/actions/workflows/docker-publish.yml)

Luxury car showroom - 3D e-commerce with full DevOps pipeline. 36 VIP cars, monochrome design, real Postgres backend, containerized and CI/CD enabled.

## Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), React, Tailwind CSS |
| APIs | Node.js 24 + Express (catalog-api, booking-api) |
| Database | PostgreSQL 17 |
| Auth | Email + password (client-side, Cognito-ready) |
| Containerization | Docker (multi-stage), Docker Compose |
| CI/CD | GitHub Actions - test, build, Trivy scan, GHCR publish |
| Infra (ready) | Terraform - VPC, EC2 t3.micro, S3, security groups |

## Features

- 36 ultra-luxury cars - Bugatti, Koenigsegg, Lamborghini, Rolls-Royce, Ferrari, McLaren, Bentley, Aston Martin, Porsche, Mercedes-AMG
- Monochrome UI - strict black and white theme, tilt-on-hover 3D viewer
- Real accounts - signup, login, admin role
- Search - model, brand, color, badge
- Compare (max 3) + Saved list with remove and clear-all
- Test drive bookings + reservations with DB transaction lock
- Admin panel - stats dashboard, car CRUD, booking approvals

## Run locally

    git clone https://github.com/fazilashoukatcloudops-tech/VeloraMotors.git
    cd VeloraMotors
    docker compose up -d --build

- Frontend:    http://localhost:3000
- Catalog API: http://localhost:3001
- Booking API: http://localhost:3002
- Admin login: admin@velora.com / admin123

## CI/CD

On push to main:
1. CI workflow - tests APIs, builds web, builds Docker images, Trivy scan
2. Publish workflow - pushes images to ghcr.io/<owner>/velora-{catalog-api,booking-api,web}

## Terraform

infra/envs/dev/ - VPC, EC2 t3.micro, S3, security groups (validate ready).

## License

MIT
