# Pitfalls Research — ML Decision Assistant

## Critical Pitfalls

### 1. Python-from-Node.js Anti-Pattern
**Warning signs:** Using `child_process.spawn('python', ...)` to run ML code from Node.js.
**Why it's dangerous:** Unmanageable process lifecycle, no error recovery, memory leaks, no scalability.
**Prevention:** Treat Python as a separate service with its own API (FastAPI). Node.js communicates via HTTP/Redis only.
**Phase:** Phase 1 (architecture foundation — get this right from day 1)

### 2. Train-Serve Skew in Analysis Pipeline
**Warning signs:** Preprocessing logic duplicated between analysis module and training module. Different transformations applied at different stages.
**Why it's dangerous:** Model trained on differently processed data than what it receives at inference time. Results are unreliable.
**Prevention:** Use scikit-learn Pipeline objects. Bundle preprocessing + model into single serializable pipeline. Same transform applied everywhere.
**Phase:** Phase 3-4 (Module 3 analysis and Module 4 training)

### 3. Data Leakage in the Leakage Detector
**Warning signs:** Computing correlation between features and target before train/test split. Using test data statistics for imputation.
**Why it's dangerous:** The very tool meant to detect leakage introduces leakage. Ironic and hard to catch.
**Prevention:** All statistical analysis in Module 3 must happen on training data only (after split). Test data is never seen during analysis.
**Phase:** Phase 3 (Module 3 — critical to get right)

### 4. WebSocket Connection Management
**Warning signs:** WebSocket connections not properly cleaned up. No reconnection logic. Memory grows with abandoned connections.
**Why it's dangerous:** Server runs out of memory or file descriptors under load. Users see stale progress.
**Prevention:** Implement connection heartbeats, automatic cleanup on disconnect, Redis adapter for horizontal scaling, reconnection with exponential backoff on client.
**Phase:** Phase 6 (WebSocket integration)

### 5. Celery Task Result Size
**Warning signs:** Storing full trained models or large DataFrames in Celery result backend (Redis).
**Why it's dangerous:** Redis is in-memory. Large results fill memory and crash Redis, taking down the entire task queue.
**Prevention:** Store large artifacts (models, charts, DataFrames) on filesystem/S3. Only store metadata and file paths in Celery results and MongoDB.
**Phase:** Phase 3-4 (when ML results start flowing)

### 6. LLM Response Parsing Failures
**Warning signs:** Assuming LLM always returns well-structured JSON or follows the system prompt format perfectly.
**Why it's dangerous:** One malformed LLM response crashes the pipeline. Different providers return slightly different formats.
**Prevention:** Always parse LLM output with error handling. Use structured output (JSON mode) when available. Implement validation layer that rejects malformed responses and retries with clarification prompt.
**Phase:** Phase 7 (LLM integration)

## Moderate Pitfalls

### 7. MongoDB Document Size for SESSION_STATE
**Warning signs:** Storing full dataset contents or model binaries inside MongoDB documents.
**Why it's dangerous:** MongoDB has a 16MB document size limit. Large SESSION_STATE objects will fail silently.
**Prevention:** SESSION_STATE stores metadata and references only. Datasets, models, and charts stored on filesystem with paths in MongoDB.
**Phase:** Phase 1 (schema design)

### 8. File Upload Security
**Warning signs:** No validation on uploaded files. Trusting file extensions. No size limits.
**Why it's dangerous:** Malicious file uploads, server disk exhaustion, path traversal attacks.
**Prevention:** Validate MIME type (not just extension). Enforce size limits (50MB for v1). Sanitize filenames. Store in isolated directory with UUID names. Scan for malicious content.
**Phase:** Phase 2 (dataset management)

### 9. Race Conditions in Multi-Model Training
**Warning signs:** Multiple Celery tasks writing to the same SESSION_STATE simultaneously.
**Why it's dangerous:** Last-write-wins causes data loss. Progress updates overwrite each other.
**Prevention:** Use MongoDB atomic operations ($push, $set on specific paths). Each model training task updates its own sub-document. Aggregate at read time.
**Phase:** Phase 4 (parallel model training)

### 10. Student vs Professional Feature Drift
**Warning signs:** Professional features implemented first, student features bolted on as afterthoughts.
**Why it's dangerous:** Student experience feels like a degraded version rather than a purposeful learning journey.
**Prevention:** Design the role-based component architecture from Phase 1. Both portals should be first-class citizens with shared base components and role-specific wrappers.
**Phase:** Phase 1 (foundation) and Phase 8 (student features)

### 11. LLM Cost Explosion
**Warning signs:** Sending full datasets or long conversation histories to LLM on every request.
**Why it's dangerous:** LLM API costs scale with token count. A 10,000-row dataset as context = massive bills.
**Prevention:** Never send raw data to LLM. Send computed summaries (stats, distributions, findings). Use token budgets. Cache LLM responses for identical inputs. Implement rate limiting per user.
**Phase:** Phase 7 (LLM integration)

### 12. Blocking the Node.js Event Loop
**Warning signs:** Synchronous file reads, heavy JSON parsing, or large data transformations in Express route handlers.
**Why it's dangerous:** Node.js is single-threaded. Blocking the event loop freezes ALL users, not just the requesting one.
**Prevention:** All heavy operations go to Python service. Node.js only handles routing, auth, and proxying. Use streams for file uploads. Never parse large CSVs in Node.js.
**Phase:** All phases (ongoing vigilance)

## Minor Pitfalls

### 13. Inconsistent Error Formats
**Prevention:** Define a standard error response schema used by both Node.js and Python services. Frontend handles one format.

### 14. Missing CORS Configuration
**Prevention:** Configure CORS properly from Phase 1. Allow specific origins only. Don't use `*` in production.

### 15. No Request Timeout on ML Tasks
**Prevention:** Set maximum execution time per Celery task (e.g., 5 minutes for training). Send timeout error to frontend rather than hanging forever.

### 16. Ignoring Timezone Issues
**Prevention:** Store all timestamps in UTC. Convert to user's timezone only in the frontend.
