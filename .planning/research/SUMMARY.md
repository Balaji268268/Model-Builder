# Research Summary — ML Decision Assistant

## Key Findings

### Stack
**MERN + Python microservice** is the right architecture. Key additions from research:
- **FastAPI** over Flask for the Python service (async-native, auto-docs, better performance)
- **LiteLLM** as the multi-provider LLM abstraction layer (supports Vertex AI, OpenRouter, NVIDIA, Grok with built-in failover chains and circuit breakers)
- **Plotly.js** for frontend interactive charts (superior to Chart.js for scientific/ML data)
- **Vite** for React build tooling (CRA is deprecated)
- **ioredis** for Node.js Redis client (subscribes to Celery progress pub/sub)

### Table Stakes
Users of ML pipeline tools expect:
- Dataset upload + preview + basic stats
- Automated analysis (missing values, distributions, correlations)
- Model training with metrics comparison
- Standard visualizations (confusion matrix, ROC, feature importance)
- Project save/load

### Differentiators (What Sets This Apart)
1. **Traceable recommendation engine** — every recommendation links to a source observation with causal chain. No ML tool does this systematically.
2. **Dual-portal with adaptive depth** — same pipeline, two experiences. Not just a "simplified mode" but a genuine learning journey for students.
3. **Blocking gates** — prevents common ML mistakes (leakage, wrong metrics) before they happen. Most tools let users shoot themselves in the foot.
4. **Multi-provider LLM failover** — zero-downtime AI intelligence layer.

### Watch Out For
1. **Python-from-Node anti-pattern** — never use child_process. FastAPI as separate service only.
2. **Train-serve skew** — use scikit-learn Pipeline objects to bundle preprocessing + model.
3. **Redis memory** — store large artifacts (models, charts) on filesystem, not in Redis/Celery results.
4. **LLM cost control** — never send raw data to LLM. Send computed summaries only. Cache responses.
5. **MongoDB 16MB limit** — SESSION_STATE stores metadata + references, never raw data.
6. **WebSocket cleanup** — implement heartbeats, reconnection, and horizontal scaling with Redis adapter.

### Architecture Decision: LLM Gateway
**Recommended: LiteLLM** — provides unified OpenAI-compatible API across all four providers (Vertex AI, OpenRouter, NVIDIA, Grok). Built-in sequential fallback chains, circuit breakers, retry logic, and cost tracking. Eliminates need to write custom gateway code.

Alternative: Custom thin abstraction layer if LiteLLM adds unwanted dependency overhead. More control but more maintenance.

### Build Order Recommendation
```
Phase 1: Foundation (Auth, DB, project scaffold)
Phase 2: Dataset Management (upload, preview, storage)
Phase 3: Python ML Core (FastAPI + Celery + Modules 1-3)
Phase 4: Training Pipeline (Modules 4-5, model registry)
Phase 5: Recommendations & Output (Modules 6-7, 10)
Phase 6: Real-Time & Visualization (WebSocket, Plotly)
Phase 7: LLM Integration (multi-provider, Modules 1/9)
Phase 8: Student Portal (progress tracking, learning paths)
```

## Files
- `.planning/research/STACK.md` — full technology recommendations with versions
- `.planning/research/FEATURES.md` — table stakes vs differentiators vs anti-features
- `.planning/research/ARCHITECTURE.md` — system diagram, data flows, MongoDB schema
- `.planning/research/PITFALLS.md` — 16 identified risks with prevention strategies
