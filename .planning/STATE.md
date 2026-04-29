# Project State: Model Builder

## Project Reference

See: .planning/PROJECT.md (updated 2026-04-29)

**Core value:** Every ML decision is traceable, validated, and backed by real computed evidence.
**Current focus:** Phase 1 — Foundation & Authentication

## Current Milestone

**Milestone 1: v1.0 — Full ML Decision Assistant**

| Phase | Name | Status | Plans |
|-------|------|--------|-------|
| 1 | Foundation & Authentication | ● Complete | 3/3 |
| 2 | Dataset Management | ○ Pending | 0/0 |
| 3 | ML Service & Analysis Pipeline | ○ Pending | 0/0 |
| 4 | Model Training Pipeline | ○ Pending | 0/0 |
| 5 | Recommendation Engine & Output | ○ Pending | 0/0 |
| 6 | Real-Time Execution & Visualization | ○ Pending | 0/0 |
| 7 | LLM Integration | ○ Pending | 0/0 |
| 8 | Dual Portal Polish & Student Features | ○ Pending | 0/0 |

## Active Decisions

| Decision | Context | Status |
|----------|---------|--------|
| MERN + Python microservice | Best of both: MERN for web, Python for ML | Locked |
| Celery + Redis + WebSocket | Async ML execution with real-time progress | Locked |
| JWT with role at signup | Single auth, role-based UI routing | Locked |
| Multi-provider LLM failover | Vertex AI → OpenRouter → NVIDIA → Grok | Locked |
| LiteLLM for LLM gateway | Unified API, built-in failover/retry | Recommended |
| FastAPI for Python service | Async-native, auto-docs, better than Flask | Recommended |

## Flags

- No blockers
- GSD subagents not installed (inline execution)

---
*Last updated: 2026-04-29 after project initialization*
