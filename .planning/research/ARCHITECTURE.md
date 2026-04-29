# Architecture Research — ML Decision Assistant

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │   Auth    │  │ Dashboard│  │ Pipeline │  │  Visualizer   │  │
│  │  Module   │  │  (Role)  │  │  Wizard  │  │  (Plotly.js)  │  │
│  └──────────┘  └──────────┘  └──────────┘  └───────────────┘  │
│        │              │              │              │           │
│  ┌─────┴──────────────┴──────────────┴──────────────┘          │
│  │            REST API (Axios)  +  WebSocket (Socket.IO)       │
│  └─────────────────────────────────────────────────────────────│
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY (Node.js/Express)                │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │   Auth   │  │ Project  │  │  Dataset  │  │   WebSocket   │  │
│  │ Middleware│  │  Routes  │  │  Routes   │  │   Manager     │  │
│  └──────────┘  └──────────┘  └──────────┘  └───────────────┘  │
│        │              │              │              │           │
│  ┌─────┴──────────────┴──────────────┘              │          │
│  │         MongoDB (Mongoose)                        │          │
│  └───────────────────────────────────────────────────┘          │
│                              │                                  │
│                    ┌─────────┴─────────┐                       │
│                    │   Redis (ioredis)  │                       │
│                    │  Task Queue + Pub/Sub                      │
│                    └─────────┬─────────┘                       │
└──────────────────────────────┼──────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                   ML SERVICE (Python/FastAPI)                    │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │  Celery  │  │  Module  │  │  Model   │  │    LLM        │  │
│  │  Worker  │  │  Engine  │  │ Registry │  │   Gateway     │  │
│  └──────────┘  └──────────┘  └──────────┘  └───────────────┘  │
│                                                                 │
│  Module Engine contains:                                        │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ M1: Problem   │ M2: Dataset  │ M3: Analysis              │ │
│  │ M4: Training  │ M5: Insights │ M6: Recommendations       │ │
│  │ M7: Improve   │ M8: Models   │ M9: Adaptation            │ │
│  │ M10: Output                                               │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## Component Boundaries

### Frontend (React)
**Responsibility:** UI rendering, role-based component switching, user interactions, real-time display.
**Owns:** UI state, display logic, role-based routing.
**Does NOT own:** ML computation, data analysis, auth validation (only display).

### API Gateway (Node.js/Express)
**Responsibility:** Authentication, authorization, project CRUD, dataset management, WebSocket management, task dispatching to Python service.
**Owns:** User data, project metadata, file storage references, session management.
**Does NOT own:** ML computation, model training, analysis logic.

### ML Service (Python/FastAPI)
**Responsibility:** All ML computation — data analysis, model training, insight generation, recommendations.
**Owns:** ML pipeline logic, model registry, analysis algorithms, trained model artifacts.
**Does NOT own:** User authentication, project management, file uploads.

### LLM Gateway (within Python service)
**Responsibility:** Natural language processing for problem understanding, explanation generation, recommendation narration.
**Owns:** Provider failover logic, prompt templates, response parsing.
**Does NOT own:** ML computation (uses results from Module Engine).

## Data Flow

### Training Flow
```
1. User uploads CSV → Node.js (multer) → filesystem/S3
2. User starts pipeline → Node.js → POST to FastAPI → Celery task enqueued
3. Celery worker runs modules sequentially:
   M1 (Problem) → M2 (Dataset) → M3 (Analysis) → M4 (Training) → M5 (Insights)
4. At each module: worker publishes progress to Redis pub/sub
5. Node.js listens on Redis → broadcasts via WebSocket → React updates UI
6. Results stored: MongoDB (SESSION_STATE, metrics) + filesystem (models, charts)
7. M6 (Recommendations) → M10 (Output) → final results to frontend
```

### LLM Flow
```
1. User enters problem description → React → Node.js → FastAPI
2. FastAPI invokes LLM gateway with problem text + system prompt
3. LLM gateway: try Vertex AI → if fail → OpenRouter → NVIDIA → Grok
4. LLM response parsed into structured task definition
5. Task definition sent back to frontend for user confirmation
6. Confirmed definition stored in SESSION_STATE → drives M2-M10
```

## MongoDB Schema Design

### Collections
```
users: { _id, email, password_hash, role, profile, created_at }
projects: { _id, user_id, name, session_state, created_at, updated_at }
datasets: { _id, project_id, filename, filepath, metadata, created_at }
analyses: { _id, project_id, module, results, created_at }
models: { _id, project_id, name, metrics, model_path, created_at }
recommendations: { _id, project_id, priority, issue, source, action, impact }
progress_tracking: { _id, user_id, modules_completed, quizzes, learning_path }
```

### SESSION_STATE Storage
The SESSION_STATE object from the system prompt maps directly to a MongoDB document embedded in the `projects` collection. Each module update writes to this document.

## Build Order (Dependency-Driven)

```
Phase 1: Foundation
  → Express server, MongoDB connection, User model, JWT auth, role middleware
  → React app scaffold, auth pages, role-based routing

Phase 2: Dataset Management
  → File upload API, dataset preview, storage
  → React dataset upload/preview components

Phase 3: Python ML Service
  → FastAPI scaffold, Celery + Redis setup
  → Module 1-3 (Problem, Dataset validation, Analysis)
  → Communication bridge: Node.js ↔ FastAPI

Phase 4: Model Training Pipeline
  → Module 4-5 (Training, Insights)
  → Model registry, complexity gates, leakage guards

Phase 5: Recommendation & Output
  → Module 6-7 (Recommendations, Dataset Improvement)
  → Module 10 (Structured Output)

Phase 6: Real-Time & Visualization
  → WebSocket integration (Socket.IO + Redis pub/sub)
  → Plotly chart rendering
  → Live progress updates

Phase 7: LLM Integration
  → Multi-provider gateway (LiteLLM or custom)
  → Module 1 natural language processing
  → Module 9 adaptive explanations

Phase 8: Student Portal
  → Progress tracking, learning paths
  → Educational overlays, concept explanations
  → Wizard-style flow constraints
```
