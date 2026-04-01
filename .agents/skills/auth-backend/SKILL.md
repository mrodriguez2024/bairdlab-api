---
name: auth-backend
description: >
  Auth JWT: access + refresh tokens, hash con bcrypt, guards, rate limiting, auditoría.
priority: core
layer: backend
agentId: security-guard
---

# Auth Backend

> **Priority:** `core` · **Layer:** `backend`

Auth JWT: access + refresh tokens, hash con bcrypt, guards, rate limiting, auditoría.

## What This Skill Covers

- JWT: access corto + refresh con rotación
- Hash con bcrypt/argon2
- Guards por rol y permiso
- Blacklist de tokens (Redis/DB)
- Rate limiting en auth endpoints

## When to Activate

En cualquier API con usuarios.
