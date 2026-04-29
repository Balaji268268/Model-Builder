# Model Builder — Intelligent ML Decision Assistant

## What This Is

A dual-portal web application that guides users through the entire machine learning lifecycle — from problem definition to model training to actionable recommendations. It runs real Python/scikit-learn analysis in the backend, not simulations. Two user experiences share the same codebase: a **Professional Portal** for ML engineers who want concise, technical, full-control workflows, and a **Student Portal** for learners who get guided, educational, step-by-step experiences with progress tracking and concept explanations. The system implements a structured 10-module ML pipeline with session state management, blocking gates, and traceable recommendations.

## Core Value

Every ML decision the user makes is traceable, validated, and backed by real computed evidence — never estimates, never fabricated statistics. The system prevents compounding errors by catching data leakage, class imbalance, and misclassification risks before they propagate downstream.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Dual-portal system with role-based UI (Professional + Student)
- [ ] JWT authentication with role selection at signup
- [ ] 10-module ML pipeline with real Python execution
- [ ] Session state management persisted across sessions
- [ ] Async ML execution with live progress updates (Celery + WebSocket)
- [ ] Interactive visualizations (Plotly) + static exports + downloadable reports
- [ ] Multi-project support with full state persistence
- [ ] Student features: progress tracking, learning paths, concept explanations
- [ ] Professional features: concise UI, full pipeline control, raw code access
- [ ] Dataset upload, validation, and analysis (tabular/CSV)
- [ ] Model training with baseline selection, complexity gates, and leakage guards
- [ ] Multi-provider LLM integration with automatic failover (Vertex AI → OpenRouter → NVIDIA → Grok)
- [ ] LLM-powered conversational intelligence for problem understanding, explanations, and recommendations
- [ ] Recommendation engine with priority hierarchy and causal chain tracing
- [ ] Cloud deployment ready

### Out of Scope

- NLP/Text classification — v2.0 (architecture supports adding later)
- Computer Vision — v2.0
- Time-Series Forecasting — v1.5 (partial support planned)
- GPU-based training — v2.0 (v1 is CPU/scikit-learn only)
- Mobile app — web-first
- Real-time collaboration — single-user projects for v1
- OAuth/SSO integration — JWT email/password for v1

## Context

### The 10-Module Pipeline

The core ML pipeline implements these modules in sequence, with blocking gates between critical stages:

1. **Problem Understanding** — Parse natural language problem → structured ML task definition. Mandatory user confirmation before proceeding.
2. **Dataset Discovery & Strategy** — Find/validate datasets. Compute reliability scores. Synthetic data warnings for blocked domains (healthcare, finance, legal).
3. **Dataset Analysis** — Missing values, class balance, leakage detection, outliers, correlation/redundancy, distribution analysis. Every stat paired with interpretation.
4. **Model Selection & Training** — Baseline selection by task type, complexity justification gate, leakage guard, train/test split rules, metric selection. 80/20 stratified split default, 5-fold CV for small datasets.
5. **Insight Generation** — Diagnose model behaviour (overfit/underfit/balanced), feature importance analysis, confidence assessment tied to data reliability.
6. **Recommendation Engine** — Priority hierarchy (leakage → imbalance → feature quality → data volume → regularisation → complexity → metrics → feature engineering). Every recommendation traceable to source observation.
7. **Dataset Improvement Strategy** — Structured improvement plan with real-world vs synthetic/experimental labels.
8. **Modular Model Handling** — Model registry (classification, regression, clustering, anomaly detection). Complexity gate for advanced models (XGBoost, LightGBM).
9. **User Adaptation Engine** — Response depth governed by user profile (ml_literacy × domain_familiarity). Mid-session profile correction.
10. **Structured Output** — Standardized output schema: session summary, diagnosis, root cause, prioritized actions, confidence statement, next decision point.

### Blocking Rules (Hard Stops)

These conditions halt the pipeline and require user action:
- Module 1 task definition not confirmed by user
- Leakage columns detected and not removed (blocks Module 4)
- Synthetic data warning not acknowledged (blocks Module 3+)
- Non-tabular data detected (blocks all modules in v1)
- Dataset < 50 rows (blocks Module 4 with explicit warning)

### Dual Portal Behaviour

**Professional Portal (ml_literacy=high):**
- Concise, technical language. No analogies unless non-obvious.
- Can skip/override module steps. Full pipeline control.
- Raw code access — view and modify generated Python code.
- Batch analysis support. Export pipeline as Python script.
- Dashboard-first UX: metrics, charts, recommendations in dense layout.

**Student Portal (ml_literacy=low/medium):**
- Plain language with inline definitions. Analogies before technical explanations.
- Wizard-style sequential flow — cannot skip critical gates.
- Progress tracking across modules and projects.
- Learning paths: structured progression from basic to advanced concepts.
- Concept explanations: "why are we doing this?" overlays at each step.
- Step-by-step reasoning shown for every decision.

### Execution Model

ML tasks execute asynchronously:
- User triggers action (e.g., "Train models")
- Node.js API enqueues task in Redis via Celery
- Python worker picks up task, executes scikit-learn code
- Progress updates streamed via WebSocket to React frontend
- Results (metrics, charts, trained models) stored in MongoDB + filesystem
- Frontend updates in real-time as results arrive

### Model Registry (v1.0 — Tabular Only)

**Classification:** Logistic Regression, Decision Tree, Random Forest, Gradient Boosting, XGBoost*, LightGBM*, SVM (small datasets)
**Regression:** Linear Regression, Ridge, Lasso, ElasticNet, Random Forest Regressor, Gradient Boosting Regressor, XGBoost Regressor*
**Clustering:** K-Means, MiniBatchKMeans, DBSCAN, Agglomerative, Gaussian Mixture Models
**Anomaly Detection:** Isolation Forest, One-Class SVM, Local Outlier Factor

*Requires complexity gate pass

## Constraints

- **Tech Stack**: MERN (MongoDB, Express, React, Node.js) + Python microservice (Flask/FastAPI) + Celery + Redis — decided, not negotiable
- **v1 Data Type**: Tabular only (CSV/Excel). Architecture must support adding NLP/CV later without rewrite.
- **Execution**: CPU-only for v1. scikit-learn + pandas + numpy + matplotlib/Plotly. Architecture must support GPU workers in Celery pool for v2.
- **Deployment**: Cloud server (production-ready from v1)
- **Auth**: JWT-based with role field (professional/student). Single auth system, role-based UI routing.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| MERN + Python microservice | MERN for web layer, Python for ML ecosystem (scikit-learn, pandas). Best of both worlds. | — Pending |
| Celery + Redis + WebSocket | Async task queue prevents UI blocking during training. WebSocket provides real-time progress. Professional-grade execution model. | — Pending |
| JWT with role at signup | Single auth codebase, role stored in JWT claims. Most efficient for dual-portal with shared backend. | — Pending |
| Plotly for interactive charts | matplotlib for backend generation, Plotly for frontend interactivity. Both static exports and interactive exploration. | — Pending |
| Tabular-only v1 | scikit-learn covers tabular comprehensively. NLP/CV require different model families, preprocessing, and potentially GPU — defer to v2. | — Pending |
| Same app, role-based UI | Shared codebase reduces maintenance. Role determines component rendering, explanation depth, and feature access. | — Pending |
| Multi-provider LLM failover | Vertex AI (primary) → OpenRouter → NVIDIA → Grok. Automatic cascading failover eliminates single-provider dependency. User's existing API keys for all four providers. | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-04-29 after initialization*
