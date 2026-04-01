---
name: api-client
description: >
  Centraliza comunicación HTTP: instancia base, interceptores, hooks de data-fetching.
priority: core
layer: frontend
agentId: component-builder
---

# API Client

> **Priority:** `core` · **Layer:** `frontend`

Centraliza comunicación HTTP: instancia base, interceptores, hooks de data-fetching.

## What This Skill Covers

- Instancia base con baseURL y headers
- Interceptores: token, refresh, logout en 401
- Hooks con TanStack Query/SWR por recurso
- Tipado de request/response con DTOs
- Manejo centralizado de errores HTTP

## When to Activate

Antes de la primera llamada real al backend.
