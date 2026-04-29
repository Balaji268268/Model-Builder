# Features Research — ML Decision Assistant

## Table Stakes (Must Have or Users Leave)

### Authentication & User Management
- Email/password signup with role selection (Professional/Student)
- JWT-based session management with refresh tokens
- Password reset via email
- User profile with settings

### Dataset Handling
- CSV file upload with size validation
- Dataset preview (first N rows, column types, basic stats)
- Dataset storage and retrieval across sessions
- Multiple datasets per project

### ML Pipeline Execution
- Problem type detection (classification/regression/clustering)
- Automated data analysis (missing values, distributions, correlations)
- Model training with baseline selection
- Train/test split with stratification
- Performance metrics display (accuracy, F1, RMSE, etc.)
- Model comparison table

### Visualization
- Class distribution charts
- Correlation heatmaps
- Feature importance bar charts
- Confusion matrices
- ROC/PR curves
- Residual plots (regression)

### Project Management
- Create/save/load projects
- Project history and status tracking
- Full SESSION_STATE persistence

### Responsive Design
- Desktop-optimized (ML work is primarily desktop)
- Tablet-compatible layouts

## Differentiators (Competitive Advantage)

### Dual-Portal System
- Role-based UI rendering from single codebase
- Adaptive explanation depth based on user profile
- Professional: dense dashboard, skip controls, raw code access
- Student: wizard flow, concept overlays, progress tracking

### Traceable Recommendation Engine
- Priority-ordered recommendations with causal chains
- Every recommendation linked to source observation
- Contradiction detection across recommendations
- Blocking rules that prevent common ML mistakes

### Data Quality Guards
- Automated leakage detection (Module 3C)
- Class imbalance severity classification with automatic SMOTE recommendation
- Complexity gate for advanced models
- Synthetic data warnings for blocked domains

### Real-Time Execution
- WebSocket-based live progress during training
- Async task queue prevents UI blocking
- Multiple models trainable in parallel

### LLM-Powered Intelligence
- Natural language problem understanding
- Adaptive explanations (analogies for students, concise for professionals)
- Context-aware recommendations
- Multi-provider failover for reliability

### Student Learning Features
- Progress tracking across modules and projects
- Learning paths (beginner → intermediate → advanced)
- Concept explanations with "why are we doing this?" overlays
- Step-by-step reasoning for every decision
- Quiz/knowledge checks at module gates

### Report Generation
- Downloadable PDF/HTML reports with full analysis
- Static chart exports (PNG)
- Interactive chart exports (HTML with Plotly)

## Anti-Features (Deliberately NOT Building)

| Feature | Reason |
|---------|--------|
| Auto-ML "black box" mode | Core value is traceability — users must understand decisions |
| Real-time collaboration | Adds complexity without core value. Single-user for v1. |
| Custom model code editor | Users aren't writing models — the system selects and trains them |
| GPU training in v1 | scikit-learn is CPU-only. GPU deferred to v2 (deep learning) |
| Mobile-native app | ML work is desktop-first. Responsive web is sufficient. |
| Marketplace for models | Out of scope — this is a decision assistant, not a model store |
| Automated deployment | v1 stops at recommendation. Deployment pipeline is v3+. |

## Feature Complexity Notes

| Feature | Complexity | Dependencies |
|---------|------------|-------------|
| Dual-portal UI | Medium | Auth system, role management |
| 10-module pipeline | High | Python ML service, all analysis modules |
| WebSocket progress | Medium | Celery, Redis pub/sub, Socket.IO |
| LLM integration | Medium | Multi-provider gateway, prompt engineering |
| Student progress tracking | Medium | MongoDB schema, frontend state |
| Report generation | Low-Medium | Plotly exports, PDF library |
| Leakage detection | Medium | Statistical analysis, domain rules |
| Recommendation engine | High | All 5 prior modules must feed into it |
