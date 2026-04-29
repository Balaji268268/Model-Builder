<!-- GSD:project-start source:PROJECT.md -->
## Project

**Model Builder — Intelligent ML Decision Assistant**

A dual-portal web application that guides users through the entire machine learning lifecycle — from problem definition to model training to actionable recommendations. It runs real Python/scikit-learn analysis in the backend, not simulations. Two user experiences share the same codebase: a **Professional Portal** for ML engineers who want concise, technical, full-control workflows, and a **Student Portal** for learners who get guided, educational, step-by-step experiences with progress tracking and concept explanations. The system implements a structured 10-module ML pipeline with session state management, blocking gates, and traceable recommendations.

**Core Value:** Every ML decision the user makes is traceable, validated, and backed by real computed evidence — never estimates, never fabricated statistics. The system prevents compounding errors by catching data leakage, class imbalance, and misclassification risks before they propagate downstream.

### Constraints

- **Tech Stack**: MERN (MongoDB, Express, React, Node.js) + Python microservice (Flask/FastAPI) + Celery + Redis — decided, not negotiable
- **v1 Data Type**: Tabular only (CSV/Excel). Architecture must support adding NLP/CV later without rewrite.
- **Execution**: CPU-only for v1. scikit-learn + pandas + numpy + matplotlib/Plotly. Architecture must support GPU workers in Celery pool for v2.
- **Deployment**: Cloud server (production-ready from v1)
- **Auth**: JWT-based with role field (professional/student). Single auth system, role-based UI routing.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:research/STACK.md -->
## Technology Stack

## Recommended Stack (2025)
### Frontend
| Technology | Version | Rationale | Confidence |
|-----------|---------|-----------|------------|
| React | 18.x | User-specified (MERN). Component-based architecture ideal for role-based UI switching. | High |
| Vite | 5.x | Fast build tooling, HMR. Better than CRA (deprecated). | High |
| Socket.IO Client | 4.x | WebSocket client for real-time training progress. Native WebSocket alternative works but Socket.IO handles reconnection/fallback. | High |
| Plotly.js | 2.x | Interactive charts for ML visualizations. Superior to Chart.js for scientific data (heatmaps, scatter matrices, residual plots). | High |
| React Router | 6.x | Role-based routing (professional vs student views). | High |
| Axios | 1.x | HTTP client for API calls. | High |
| Zustand or Redux Toolkit | Latest | State management for SESSION_STATE object. Zustand is lighter; Redux Toolkit if team prefers. | Medium |
### Backend — API Layer (Node.js)
| Technology | Version | Rationale | Confidence |
|-----------|---------|-----------|------------|
| Express.js | 4.x | User-specified (MERN). Mature, well-documented. | High |
| Socket.IO Server | 4.x | WebSocket server for broadcasting ML task progress from Redis pub/sub. | High |
| jsonwebtoken (JWT) | 9.x | JWT auth with role claims (professional/student). | High |
| bcryptjs | 2.x | Password hashing. | High |
| multer | 1.x | File upload handling (CSV/Excel datasets). | High |
| ioredis | 5.x | Redis client for Celery task queue and pub/sub subscription. | High |
| cors | 2.x | Cross-origin resource sharing. | High |
| helmet | 7.x | Security headers. | High |
| express-rate-limit | 7.x | API rate limiting. | High |
| mongoose | 8.x | MongoDB ODM. User-specified (MERN). | High |
### Backend — ML Execution (Python)
| Technology | Version | Rationale | Confidence |
|-----------|---------|-----------|------------|
| FastAPI | 0.110+ | API framework for Python ML service. Faster than Flask, async-native, auto-docs. | High |
| Celery | 5.4+ | Distributed task queue for async ML execution. Industry standard. | High |
| Redis | 7.x | Message broker for Celery + pub/sub for progress updates. | High |
| scikit-learn | 1.5+ | Core ML library. Covers all v1 model registry (classification, regression, clustering, anomaly detection). | High |
| pandas | 2.2+ | Data manipulation and analysis. | High |
| numpy | 1.26+ | Numerical computing. | High |
| matplotlib | 3.9+ | Static chart generation (backend). | High |
| plotly | 5.x | Interactive chart JSON generation (sent to frontend). | High |
| joblib | 1.4+ | Model serialization/deserialization. Part of scikit-learn ecosystem. | High |
| scipy | 1.14+ | Statistical tests (Shapiro-Wilk, correlation). | High |
| imbalanced-learn | 0.12+ | SMOTE and resampling techniques. | High |
| openpyxl | 3.x | Excel file reading. | Medium |
### LLM Integration
| Technology | Version | Rationale | Confidence |
|-----------|---------|-----------|------------|
| LiteLLM | Latest | Unified API for multi-provider LLM calls. Supports Vertex AI, OpenRouter, NVIDIA, Grok. Built-in failover, retries, circuit breakers. | High |
| OR: Custom gateway | — | Build thin abstraction layer with sequential fallback. More control, more maintenance. | Medium |
### Database
| Technology | Version | Rationale | Confidence |
|-----------|---------|-----------|------------|
| MongoDB | 7.x | User-specified (MERN). Document-oriented suits SESSION_STATE storage, flexible schemas for different ML task types. | High |
| Redis | 7.x | Celery broker + pub/sub + caching. | High |
### DevOps / Cloud
| Technology | Version | Rationale | Confidence |
|-----------|---------|-----------|------------|
| Docker | Latest | Containerize all services (Node.js, Python, Redis, MongoDB). | High |
| Docker Compose | Latest | Local development orchestration. | High |
| Nginx | Latest | Reverse proxy, static file serving, WebSocket proxying. | High |
## What NOT to Use
| Technology | Reason |
|-----------|--------|
| Create React App (CRA) | Deprecated. Use Vite instead. |
| Flask (for ML service) | FastAPI is faster, async-native, better typed. Flask is fine but FastAPI is the modern choice. |
| child_process (Python from Node) | Anti-pattern. Never spawn Python from Node.js in production. Use separate service with API. |
| pickle (alone) | Use joblib for model serialization — safer, handles numpy arrays better. |
| GraphQL | Overkill for this use case. REST is simpler and sufficient. |
| Tailwind CSS | Not specified by user. Use vanilla CSS or a component library if desired. |
## Build Order Implications
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->



<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->
