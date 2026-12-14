# Infrastructure

Terraform for AWS ap-south-1 (Mumbai).

| Folder | Holds |
| --- | --- |
| `terraform/modules` | Reusable modules: network, database (RDS Postgres), cache (ElastiCache), ecs-service, storage (S3), cdn |
| `terraform/envs/staging` | Staging environment wiring the modules together |
| `terraform/envs/production` | Production environment, same modules, larger sizes |

Local development services (Postgres, Redis, Keycloak, Mailpit, WireMock) are defined in the root `docker-compose.yml`.
