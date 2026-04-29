# Requirements: Model Builder — Intelligent ML Decision Assistant

**Defined:** 2026-04-29
**Core Value:** Every ML decision the user makes is traceable, validated, and backed by real computed evidence — never estimates, never fabricated statistics.

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Authentication

- [ ] **AUTH-01**: User can create account with email, password, and role selection (Professional/Student)
- [ ] **AUTH-02**: User receives JWT token on login with role claim embedded
- [ ] **AUTH-03**: User can reset password via email link
- [ ] **AUTH-04**: User session persists via refresh tokens across browser sessions
- [ ] **AUTH-05**: API routes enforce role-based access control middleware

### Project Management

- [ ] **PROJ-01**: User can create new ML projects with name and description
- [ ] **PROJ-02**: User can save and load full SESSION_STATE across sessions
- [ ] **PROJ-03**: User can maintain multiple projects simultaneously
- [ ] **PROJ-04**: User can delete projects and associated data

### Dataset Management

- [ ] **DATA-01**: User can upload CSV/Excel files (up to 50MB)
- [ ] **DATA-02**: User can preview dataset (first 100 rows, column types, basic stats)
- [ ] **DATA-03**: Uploaded datasets persist across sessions and link to projects
- [ ] **DATA-04**: System validates file type, size, and basic structure on upload

### ML Pipeline — Analysis (Modules 1-3)

- [ ] **PIPE-01**: System parses natural language problem statement into structured task definition (via LLM)
- [ ] **PIPE-02**: User confirms task definition before pipeline proceeds (blocking gate)
- [ ] **PIPE-03**: System computes missing value analysis with severity classification
- [ ] **PIPE-04**: System detects class imbalance with ratio and severity rating
- [ ] **PIPE-05**: System detects potential data leakage columns with explanations
- [ ] **PIPE-06**: System analyzes outliers via IQR/z-score with recommendations
- [ ] **PIPE-07**: System computes feature correlation matrix and flags redundancy
- [ ] **PIPE-08**: System computes distribution analysis with skewness and normality tests

### ML Pipeline — Training (Modules 4-5)

- [ ] **TRAIN-01**: System selects baseline models from registry based on task type
- [ ] **TRAIN-02**: System applies complexity gate before recommending advanced models
- [ ] **TRAIN-03**: System blocks training if leakage columns not removed
- [ ] **TRAIN-04**: System performs stratified train/test split (80/20 default, 5-fold CV for small datasets)
- [ ] **TRAIN-05**: System trains models and computes train/test metrics
- [ ] **TRAIN-06**: System classifies model behaviour (overfit/underfit/balanced)
- [ ] **TRAIN-07**: System extracts feature importance from tree-based models

### ML Pipeline — Recommendations (Modules 6-7, 10)

- [ ] **REC-01**: System generates prioritized recommendations using 8-level hierarchy
- [ ] **REC-02**: Every recommendation traces to source observation (causal chain)
- [ ] **REC-03**: System checks recommendations for contradictions before output
- [ ] **REC-04**: System produces structured output with session summary, diagnosis, actions, confidence
- [ ] **REC-05**: System provides dataset improvement strategy with real-world vs experimental labels

### Visualization

- [ ] **VIZ-01**: Interactive class distribution charts (Plotly)
- [ ] **VIZ-02**: Interactive correlation heatmap
- [ ] **VIZ-03**: Feature importance bar chart
- [ ] **VIZ-04**: Confusion matrix visualization
- [ ] **VIZ-05**: ROC and Precision-Recall curves
- [ ] **VIZ-06**: Downloadable static chart exports (PNG)
- [ ] **VIZ-07**: Downloadable analysis report (HTML/PDF)

### Real-Time Execution

- [ ] **RT-01**: ML tasks execute asynchronously via Celery + Redis
- [ ] **RT-02**: Live progress updates stream to frontend via WebSocket
- [ ] **RT-03**: User can navigate app while training runs in background

### LLM Integration

- [ ] **LLM-01**: Multi-provider gateway with sequential failover (Vertex AI → OpenRouter → NVIDIA → Grok)
- [ ] **LLM-02**: LLM powers Module 1 (problem understanding from natural language)
- [ ] **LLM-03**: LLM powers Module 9 (adaptive explanations based on user profile)
- [ ] **LLM-04**: LLM responses validated and parsed with error handling and retry

### Dual Portal — Professional

- [ ] **PRO-01**: Dashboard-first UX with dense metric layout
- [ ] **PRO-02**: Can skip optional module steps for faster workflow
- [ ] **PRO-03**: Access to raw generated Python code
- [ ] **PRO-04**: Concise, technical language (no analogies unless non-obvious)

### Dual Portal — Student

- [ ] **STU-01**: Wizard-style sequential flow through modules
- [ ] **STU-02**: Progress tracking across modules and projects
- [ ] **STU-03**: Concept explanation overlays ("why are we doing this?")
- [ ] **STU-04**: Step-by-step reasoning shown for every ML decision
- [ ] **STU-05**: Learning paths (beginner → intermediate → advanced)

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Extended Data Types

- **EXT-01**: NLP / text classification support
- **EXT-02**: Computer vision / image classification support
- **EXT-03**: Time-series forecasting support (partial — v1.5 target)

### Advanced Features

- **ADV-01**: GPU-based model training (deep learning)
- **ADV-02**: OAuth/SSO authentication (Google, GitHub)
- **ADV-03**: Real-time collaboration on projects
- **ADV-04**: Pipeline export as standalone Python script
- **ADV-05**: Model deployment recommendations
- **ADV-06**: Student quizzes and knowledge assessments

### Admin

- **ADMIN-01**: Admin dashboard for user management
- **ADMIN-02**: Usage analytics and LLM cost tracking
- **ADMIN-03**: System health monitoring

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Auto-ML black box mode | Core value is traceability — users must understand decisions |
| Real-time collaboration | High complexity, not core to v1 value |
| Custom model code editor | Users aren't writing models — the system selects and trains them |
| Mobile native app | ML work is desktop-first. Responsive web sufficient. |
| Model marketplace | Out of scope — this is a decision assistant, not a model store |
| Automated model deployment | v1 stops at recommendation. Deployment pipeline is v3+. |
| Video/audio data support | v1 is tabular only. Architecture supports adding later. |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| AUTH-01 | Phase 1 | Pending |
| AUTH-02 | Phase 1 | Pending |
| AUTH-03 | Phase 1 | Pending |
| AUTH-04 | Phase 1 | Pending |
| AUTH-05 | Phase 1 | Pending |
| PROJ-01 | Phase 1 | Pending |
| PROJ-02 | Phase 1 | Pending |
| PROJ-03 | Phase 1 | Pending |
| PROJ-04 | Phase 1 | Pending |
| DATA-01 | Phase 2 | Pending |
| DATA-02 | Phase 2 | Pending |
| DATA-03 | Phase 2 | Pending |
| DATA-04 | Phase 2 | Pending |
| PIPE-01 | Phase 3 | Pending |
| PIPE-02 | Phase 3 | Pending |
| PIPE-03 | Phase 3 | Pending |
| PIPE-04 | Phase 3 | Pending |
| PIPE-05 | Phase 3 | Pending |
| PIPE-06 | Phase 3 | Pending |
| PIPE-07 | Phase 3 | Pending |
| PIPE-08 | Phase 3 | Pending |
| TRAIN-01 | Phase 4 | Pending |
| TRAIN-02 | Phase 4 | Pending |
| TRAIN-03 | Phase 4 | Pending |
| TRAIN-04 | Phase 4 | Pending |
| TRAIN-05 | Phase 4 | Pending |
| TRAIN-06 | Phase 4 | Pending |
| TRAIN-07 | Phase 4 | Pending |
| REC-01 | Phase 5 | Pending |
| REC-02 | Phase 5 | Pending |
| REC-03 | Phase 5 | Pending |
| REC-04 | Phase 5 | Pending |
| REC-05 | Phase 5 | Pending |
| VIZ-01 | Phase 6 | Pending |
| VIZ-02 | Phase 6 | Pending |
| VIZ-03 | Phase 6 | Pending |
| VIZ-04 | Phase 6 | Pending |
| VIZ-05 | Phase 6 | Pending |
| VIZ-06 | Phase 6 | Pending |
| VIZ-07 | Phase 6 | Pending |
| RT-01 | Phase 6 | Pending |
| RT-02 | Phase 6 | Pending |
| RT-03 | Phase 6 | Pending |
| LLM-01 | Phase 7 | Pending |
| LLM-02 | Phase 7 | Pending |
| LLM-03 | Phase 7 | Pending |
| LLM-04 | Phase 7 | Pending |
| PRO-01 | Phase 8 | Pending |
| PRO-02 | Phase 8 | Pending |
| PRO-03 | Phase 8 | Pending |
| PRO-04 | Phase 8 | Pending |
| STU-01 | Phase 8 | Pending |
| STU-02 | Phase 8 | Pending |
| STU-03 | Phase 8 | Pending |
| STU-04 | Phase 8 | Pending |
| STU-05 | Phase 8 | Pending |

**Coverage:**
- v1 requirements: 48 total
- Mapped to phases: 48
- Unmapped: 0 ✓

---
*Requirements defined: 2026-04-29*
*Last updated: 2026-04-29 after initial definition*
