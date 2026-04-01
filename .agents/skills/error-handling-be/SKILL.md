---
name: error-handling-be
description: >
  Manejo centralizado de errores: filtro global, jerarquía de dominio, logging.
priority: quality
layer: backend
agentId: code-reviewer
---

# Error Handling (BE)

> **Priority:** `quality` · **Layer:** `backend`

Manejo centralizado de errores: filtro global, jerarquía de dominio, logging.

## What This Skill Covers

- Filtro global de excepciones
- Jerarquía: DomainError, NotFoundError, etc.
- Mapeo error → código HTTP
- Logging con contexto (user_id, request_id)
- Sin stack traces en producción

## When to Activate

Antes de primera release.
