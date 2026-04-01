---
name: cicd-pipeline
description: >
  Pipeline: lint → test → build → scan → deploy. Staging auto, prod con aprobación.
priority: infra
layer: backend
agentId: deploy-ops
---

# CI/CD Pipeline

> **Priority:** `infra` · **Layer:** `backend`

Pipeline: lint → test → build → scan → deploy. Staging auto, prod con aprobación.

## What This Skill Covers

- Pipeline GitHub Actions/GitLab CI
- Etapas: lint, test, build, scan, deploy
- Staging auto en merge a develop
- Producción con aprobación en main
- Rollback auto si healthcheck falla

## When to Activate

Desde el día uno.
