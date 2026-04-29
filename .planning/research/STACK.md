# Stack Research — ML Decision Assistant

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

**Recommendation:** Use **LiteLLM** as the abstraction layer. It provides a unified OpenAI-compatible API that routes to any provider. Failover chains are configurable. Avoids writing and maintaining custom gateway code.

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

1. **MongoDB + Express + Auth** — Foundation (can't do anything without users)
2. **Python ML service (FastAPI)** — Core value depends on this
3. **Celery + Redis** — Async execution layer
4. **React frontend** — UI layer
5. **WebSocket integration** — Real-time progress
6. **LLM integration** — Conversational intelligence layer
7. **Plotly visualizations** — Chart rendering
8. **Student-specific features** — Educational overlays, progress tracking
