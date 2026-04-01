---
name: migration-manager
description: >
  Ciclo de vida de migraciones: generación, destructivos, reversibles, CI validation.
priority: db
layer: db
agentId: db-migration
---

# Migration Manager

> **Priority:** `db` · **Layer:** `db`

Ciclo de vida de migraciones: generación, destructivos, reversibles, CI validation.

## What This Skill Covers

- Migraciones con ORM del proyecto
- Detección de cambios destructivos
- Migraciones reversibles up/down
- Validación en CI pre-producción
- Naming con timestamp

## When to Activate

Cada vez que cambia el esquema.
