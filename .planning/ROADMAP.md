# Roadmap: Model Builder — Intelligent ML Decision Assistant

**Version:** 1.0
**Created:** 2026-04-29
**Phases:** 8
**Requirements:** 48 mapped

## Milestone 1: v1.0 — Full ML Decision Assistant

### Phase 1: Foundation & Authentication
**Goal:** Establish project scaffold, database, and complete auth system with role-based access.
**Requirements:** AUTH-01, AUTH-02, AUTH-03, AUTH-04, AUTH-05, PROJ-01, PROJ-02, PROJ-03, PROJ-04

**Success Criteria:**
1. User can sign up with email/password and select Professional or Student role
2. JWT tokens issued with role claim, refresh tokens enable persistent sessions
3. Password reset flow works end-to-end via email
4. User can create, list, and delete ML projects
5. Role-based middleware blocks unauthorized access to role-specific routes

**UI hint**: yes

---

### Phase 2: Dataset Management
**Goal:** Enable dataset upload, validation, preview, and persistent storage linked to projects.
**Requirements:** DATA-01, DATA-02, DATA-03, DATA-04
**Depends on:** Phase 1

**Success Criteria:**
1. User can upload CSV/Excel files up to 50MB with type/size validation
2. Dataset preview shows first 100 rows, column types, and basic statistics
3. Datasets persist in storage and are accessible across sessions
4. Invalid files rejected with clear error messages

**UI hint**: yes

---

### Phase 3: Python ML Service & Analysis Pipeline
**Goal:** Stand up the Python microservice and implement Modules 1-3 (Problem Understanding, Dataset Validation, Dataset Analysis).
**Requirements:** PIPE-01, PIPE-02, PIPE-03, PIPE-04, PIPE-05, PIPE-06, PIPE-07, PIPE-08
**Depends on:** Phase 2

**Success Criteria:**
1. FastAPI service running independently, communicating with Node.js via REST
2. Celery + Redis task queue operational for async task execution
3. Missing value analysis computes per-column missingness with severity classification
4. Class imbalance detection computes ratio and classifies severity (balanced/moderate/severe/critical)
5. Data leakage detector flags columns with >0.95 target correlation
6. Outlier analysis via IQR/z-score flags extreme values with recommendations
7. Feature correlation matrix computed, redundant pairs (|r| > 0.85) flagged
8. Distribution analysis with skewness and normality tests completed

**UI hint**: yes

---

### Phase 4: Model Training Pipeline
**Goal:** Implement Modules 4-5 (Model Selection & Training, Insight Generation) with full model registry and safety gates.
**Requirements:** TRAIN-01, TRAIN-02, TRAIN-03, TRAIN-04, TRAIN-05, TRAIN-06, TRAIN-07
**Depends on:** Phase 3

**Success Criteria:**
1. Baseline models automatically selected from registry based on task type
2. Complexity gate blocks advanced models (XGBoost, LightGBM) unless criteria met
3. Training blocked if leakage columns from Module 3 not removed
4. Stratified 80/20 split applied; 5-fold CV used when rows < 200
5. Train/test metrics computed for all selected models
6. Model behaviour classified (overfit/underfit/balanced) with causal explanation
7. Feature importance extracted from tree-based models with dominance/fragility warnings

**UI hint**: no

---

### Phase 5: Recommendation Engine & Structured Output
**Goal:** Implement Modules 6-7 and 10 (Recommendation Engine, Dataset Improvement, Structured Output) — the core intelligence layer.
**Requirements:** REC-01, REC-02, REC-03, REC-04, REC-05
**Depends on:** Phase 4

**Success Criteria:**
1. Recommendations generated using 8-level priority hierarchy (leakage → imbalance → ... → feature engineering)
2. Every recommendation includes traceable causal chain (Module 3/4/5 → Module 5 → Module 6)
3. Contradiction guard catches and surfaces conflicting recommendations
4. Structured output produced with session summary, diagnosis, root cause, actions, confidence statement
5. Dataset improvement strategies labeled as [REAL-WORLD] or [SYNTHETIC/EXPERIMENTAL]

**UI hint**: no

---

### Phase 6: Real-Time Execution & Visualization
**Goal:** Add WebSocket-based live progress updates and interactive Plotly visualizations with export capabilities.
**Requirements:** RT-01, RT-02, RT-03, VIZ-01, VIZ-02, VIZ-03, VIZ-04, VIZ-05, VIZ-06, VIZ-07
**Depends on:** Phase 4

**Success Criteria:**
1. Celery tasks publish progress to Redis pub/sub during execution
2. Node.js relays progress via Socket.IO to connected React clients
3. User can navigate the app while ML tasks run in background
4. Interactive Plotly charts render: class distribution, correlation heatmap, feature importance, confusion matrix, ROC/PR curves
5. Static chart exports downloadable as PNG
6. Full analysis report downloadable as HTML/PDF

**UI hint**: yes

---

### Phase 7: LLM Integration & Conversational Intelligence
**Goal:** Integrate multi-provider LLM gateway for natural language problem understanding and adaptive explanations.
**Requirements:** LLM-01, LLM-02, LLM-03, LLM-04
**Depends on:** Phase 5

**Success Criteria:**
1. Multi-provider LLM gateway operational with sequential failover (Vertex AI → OpenRouter → NVIDIA → Grok)
2. Module 1 accepts natural language problem statements and produces structured task definitions via LLM
3. Module 9 generates adaptive explanations based on user profile (ml_literacy × domain_familiarity)
4. LLM responses validated with structured parsing; malformed responses trigger retry with fallback provider

**UI hint**: no

---

### Phase 8: Dual Portal Polish & Student Features
**Goal:** Implement role-specific UI experiences — professional dashboard and student learning portal.
**Requirements:** PRO-01, PRO-02, PRO-03, PRO-04, STU-01, STU-02, STU-03, STU-04, STU-05
**Depends on:** Phase 6, Phase 7

**Success Criteria:**
1. Professional portal shows dashboard-first UX with dense metric layout
2. Professionals can skip optional module steps for faster workflow
3. Professionals can view raw generated Python code
4. Professional UI uses concise, technical language throughout
5. Student portal presents wizard-style sequential flow through modules
6. Student progress tracked across modules and projects
7. Concept explanation overlays appear at key decision points
8. Step-by-step reasoning shown for every ML decision in student mode
9. Learning paths guide students from beginner to advanced

**UI hint**: yes

---

## Phase Dependencies

```
Phase 1 (Foundation)
  └→ Phase 2 (Dataset)
       └→ Phase 3 (ML Service + Analysis)
            ├→ Phase 4 (Training)
            │    ├→ Phase 5 (Recommendations)
            │    │    └→ Phase 7 (LLM Integration)
            │    └→ Phase 6 (Real-Time + Viz)
            │         └→ Phase 8 (Dual Portal)
            └────────────────────┘
```

## Summary

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|------------------|
| 1 | Foundation & Auth | Project scaffold + auth + role-based access | 9 | 5 |
| 2 | Dataset Management | Upload, validate, preview, persist datasets | 4 | 4 |
| 3 | ML Service & Analysis | Python service + Modules 1-3 | 8 | 8 |
| 4 | Training Pipeline | Modules 4-5 + model registry + safety gates | 7 | 7 |
| 5 | Recommendations | Modules 6-7, 10 + priority engine + output | 5 | 5 |
| 6 | Real-Time & Viz | WebSocket progress + Plotly charts + exports | 10 | 6 |
| 7 | LLM Integration | Multi-provider gateway + NL understanding | 4 | 4 |
| 8 | Dual Portal | Professional dashboard + student learning UX | 9 | 9 |
| **Total** | | | **48** | **48** |

---
*Roadmap created: 2026-04-29*
*Last updated: 2026-04-29 after initial creation*
