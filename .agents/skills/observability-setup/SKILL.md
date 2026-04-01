---
name: observability-setup
description: >
  Logging JSON, métricas Prometheus, tracing OpenTelemetry, alertas, dashboard.
priority: infra
layer: backend
agentId: perf-monitor
---

# Observability Setup

> **Priority:** `infra` · **Layer:** `backend`

Logging JSON, métricas Prometheus, tracing OpenTelemetry, alertas, dashboard.

## What This Skill Covers

- Logging estructurado JSON con request_id
- Métricas en /metrics (Prometheus)
- Tracing con OpenTelemetry
- Alertas: 5xx rate, p95 latency, CPU
- Dashboard con 4 golden signals

## When to Activate

Antes de ir a producción.
