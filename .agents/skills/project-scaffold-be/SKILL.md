---
name: project-scaffold-be
description: >
  Estructura backend: hexagonal/clean, DI, docker-compose, healthcheck, env validado.
priority: core
layer: backend
agentId: deploy-ops
---

# Project Scaffold (BE)

> **Priority:** `core` · **Layer:** `backend`

Estructura backend: hexagonal/clean, DI, docker-compose, healthcheck, env validado.

## What This Skill Covers

- Carpetas: domain/, application/, infrastructure/
- Inyección de dependencias
- docker-compose.yml con servicios
- Healthcheck endpoint /health
- Variables de entorno validadas con Joi/Zod

## When to Activate

Al iniciar proyecto backend nuevo.
