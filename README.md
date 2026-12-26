# VeloraMotors

Luxury Car Store - 3D E-commerce + Full DevOps Portfolio Project.

## Goal
Git push se production tak automated deployment, Infrastructure as Code, Kubernetes scaling, aur live monitoring.

## Tech Stack
- Frontend: Next.js + TypeScript + Tailwind + React Three Fiber
- APIs: Node.js + Express (catalog-api, booking-api)
- Worker: Node.js SQS consumer
- DB: Amazon RDS PostgreSQL
- Cache: Redis
- Auth: Amazon Cognito
- Storage/CDN: S3 + CloudFront
- Infra: Terraform
- Containers: Docker + Amazon ECR
- Orchestration: Amazon EKS + Helm
- Ingress: AWS Load Balancer Controller (ALB)
- CI/CD: Jenkins + Trivy
- Monitoring: Prometheus + Grafana + Alertmanager
- DNS/TLS: Route 53 + ACM

## Branch Strategy
- `main` -> production-ready
- `develop` -> integration
- `feature/<module>` -> per module branch

Flow: `feature/*` -> PR -> `develop` -> PR -> `main`

## Module Branches
feature/web, feature/catalog-api, feature/booking-api, feature/worker, feature/docker, feature/terraform, feature/kubernetes, feature/jenkins, feature/monitoring
