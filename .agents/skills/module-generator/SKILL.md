---
name: module-generator
description: >
  Genera módulo de dominio completo: entidad, repositorio, casos de uso, DTOs, controlador.
priority: core
layer: backend
agentId: api-tester
---

# Module Generator

> **Priority:** `core` · **Layer:** `backend`

Genera módulo de dominio completo: entidad, repositorio, casos de uso, DTOs, controlador.

## What This Skill Covers

- Entidad con validaciones
- Repositorio: interfaz + implementación
- Casos de uso (CQRS si aplica)
- DTOs con class-validator/Zod
- Controlador REST con Swagger

## When to Activate

Cada vez que se agrega nueva entidad.
