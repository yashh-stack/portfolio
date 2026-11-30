<div align="center">

# Yash Sharma — Systems & AI/ML Engineer
### Deterministic Systems. Relentless Momentum.

[![Live Portfolio](https://img.shields.io/badge/Production%20Portfolio-yashsharma01.vercel.app-38BDF8?style=for-the-badge&logo=vercel&logoColor=white&labelColor=09090B)](https://yashsharma01.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-yashh--stack-101218?style=for-the-badge&logo=github)](https://github.com/yashh-stack)
[![PyPI](https://img.shields.io/badge/PyPI-video--mcp-blue?style=for-the-badge&logo=pypi&logoColor=white)](https://pypi.org/project/video-mcp/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/yash-sharma-ai/)

<p align="center">
  <b>Architecting deterministic runtimes for autonomous AI systems, incident intelligence, and hybrid retrieval pipelines.</b><br>
  Engineered from strict operational constraints backwards · Shipped with measurable failure modes and empirical verification.
</p>

</div>

---

## ⚡ Verified Systems Telemetry

| Metric / Boundary | Target System | Engineering Verification |
|---|---|---|
| **`8.01ms` p95 Latency** | **TraceOps SRE Engine** | Verified across 100-run benchmark (<15ms SLO) with Cloud Trace context propagation |
| **`< 0.35ms` Loop Intercept** | **TraceOps AI Engine** | Deterministic non-autoregressive state machine intercepting cyclic tool-call loops |
| **`-74%` LLM Token Burn** | **TraceOps SRE Engine** | Span suppression filter eliminates downstream foundation model context waste |
| **`0` CWE-502 Sinks** | **NLP & ML Pipelines** | Full migration from insecure pickle/joblib to skops.io allowlists, FAISS & JSON |
| **`127.0.0.1` Loopback** | **Video MCP (PyPI)** | Hardened socket binding with Cloud Run containerized Bearer authentication guards |
| **`22 / 22` Tests Passing** | **CaseOps Vault** | SHA-256 evidence chain, DPDP PII redactor & RBI Ombudsman SLA engine |
| **`100%` Citation Gating** | **TraceRAG Platform** | Grounded chunk validation with strict `no_answer` fallbacks against hallucination |
| **`Solo Finalist`** | **RedRob Ranker** | India Runs 2026 (Redrob AI × Hack2Skill Track 1 Data & AI Challenge) |
| **`Stage 2 National Proto`** | **AeroBaori OS** | DTU SEVA First Innovation Challenge 2026 (`REG-004-OP`) & Google Fund My Crazy 2.0 Top 50 |
| **`Published PyPI Engine`** | **Video MCP** | Native Model Context Protocol server orchestrating Kling AI, ElevenLabs, Hailuo, Veo |

---

## 🏗️ Architecture Topology

```mermaid
flowchart TD
    subgraph SRE["Autonomous SRE and Telemetry"]
        O["OpenTelemetry Span Waterfall"] --> J["Tier-1 Jev Telemetry Guard"]
        J -->|"Suppressed (Healthy Sub-15ms)"| S["HTTP 200 / Suppressed 74% Token Burn"]
        J -->|"Anomaly Breached"| G["Tier-2 Gemini 1.5 Pro Multimodal RCA"]
        G --> F[("Cloud Firestore and Vector Index")]
    end

    subgraph RAG["Citation-Gated Retrieval"]
        Q["User Query / PDF Ingest"] --> H["BM25 + pgvector Hybrid Search"]
        H --> RRF["Reciprocal Rank Fusion"]
        RRF --> RK["Cross-Encoder Reranker"]
        RK --> CG{"Citation Gate and ACL Filter"}
        CG -->|"Valid Evidence"| ANS["Cited Answer (Grounded S1, S2)"]
        CG -->|"Uncertain / No Evidence"| NO["Explicit no_answer State"]
    end

    subgraph AGENT["Agentic MCP and Media"]
        AG["Claude / Gemini Agent"] --> MCP["FastMCP Video Protocol"]
        MCP --> CH["Checkpoint Cache and Pipeline Guard"]
        CH --> ENG["Kling AI / ElevenLabs / Hailuo / Veo"]
        ENG --> OUT["Autonomous Vertical Video Reel"]
    end
```

---

## 🚀 Flagship Systems & Live Builds

### 1. [TraceOps Autonomous Reliability Engines](https://github.com/yashh-stack/traceops-ai) — SRE & Deterministic Agent Circuit-Breaker
* **Competition:** Official submission for **Google DeepMind x Cloud Startup Buildathon India 2026** & **Google Cloud AI Builder Cup 2026**.
* **Architecture:** Dual-engine autonomous reliability platform. A deterministic sub-15ms Tier-1 Jev Telemetry Guard on Cloud Run intercepts high-throughput OpenTelemetry spans and suppresses 74% of healthy traces, preventing LLM context saturation. Anomalies escalate to Tier-2 Gemini 1.5 Pro for multimodal root-cause analysis, vector runbook correlation, and executable remediation.
* **Live Deployment:** [traceops-ai-engine-5l2wymqnga-el.a.run.app](https://traceops-ai-engine-5l2wymqnga-el.a.run.app) · [SRE API Docs](https://traceops-sre-engine-5l2wymqnga-uc.a.run.app/docs)
* **Stack:** `FastAPI` · `Gemini 1.5 Pro` · `OpenTelemetry Cloud Trace` · `Cloud Firestore` · `FastMCP` · `Google Cloud Run`

### 2. [CaseOps Escalation System](https://github.com/yashh-stack/caseops-escalation-system) — Statutory Evidence & Escalation Vault
* **Target Problem:** India's 1.1M annual financial cyber fraud reporting crisis and portal session timeouts.
* **Architecture:** Evidence vault and statutory escalation platform featuring SHA-256 tamper-evident chronological evidence chains, MeitY DPDP Act 2023 PII redactors (Aadhaar, PAN, Card, UPI), 30-day RBI Ombudsman statutory SLA trackers, and session-proof grievance dossier builders.
* **Verification:** 22/22 unit and cryptographic integrity tests passing.
* **Stack:** `TypeScript 5.7` · `PostgreSQL / Supabase RLS` · `Node.js` · `Vite` · `Apache 2.0`

### 2. [RedRob Ranker](https://github.com/yashh-stack/redrob-ranker) — Deterministic Candidate Discovery
* **Honor:** **Solo Finalist for India Runs 2026 Track 1** (Redrob AI × Hack2Skill).
* **Architecture:** Offline deterministic ranking pipeline combining structured attribute extraction, sparse BM25 indexing, dense vector similarity, cross-encoder neural reranking, prompt-injection trap guards, and explainable feature breakdowns.
* **Stack:** `Python` · `BM25` · `Sentence-Transformers` · `Cross-Encoder` · `FastAPI`

### 3. [Video MCP](https://github.com/yashh-stack/video-mcp) — Production-Grade AI Video Generation Server
* **Distribution:** Published on **[PyPI (`video-mcp`)](https://pypi.org/project/video-mcp/)**.
* **Architecture:** Native Model Context Protocol (MCP) server enabling Claude Desktop and Gemini CLI agents to create, voice, caption, and composite complete short-form reels in a single prompt. Implements durable checkpoint caching, rate-limit backoffs, and multi-provider failover.
* **Stack:** `Python` · `FastMCP` · `PyPI` · `Kling AI` · `ElevenLabs` · `Hailuo` · `Google Veo`

### 4. [TraceRAG Platform](https://trace-rag-system-yashsh101s-projects.vercel.app) — Citation-Gated RAG
* **Live Deployment:** [trace-rag-system.vercel.app](https://trace-rag-system-yashsh101s-projects.vercel.app) · [Codebase](https://github.com/yashh-stack/trace-rag)
* **Architecture:** Production enterprise RAG platform with reciprocal rank fusion (BM25 + pgvector), document-level ACL access control, durable background ingestion pipelines, golden-QA eval gates, and inspection consoles.
* **Stack:** `FastAPI` · `Next.js App Router` · `PostgreSQL / pgvector` · `BM25` · `Evaluation Harness`

### 5. [AeroBaori OS](https://huggingface.co/spaces/Yashsh101/baori-parasol) — Urban Microclimate Controller
* **Recognition:** **DTU SEVA First 2026 Stage 2 National Prototype** (`REG-004-OP`) & **Google Fund My Crazy 2.0 Top 50**.
* **Architecture:** Autonomous zero-drill evaporative microclimate canopy engineered for street vendors in North Indian heritage bazaars. Pairs Rajasthani stepwell (*baori*) passive thermodynamics with intermittent solar-buffered actuation ($\le 9.0\text{W}$ effective draw), yielding $\Delta T_{\text{sensible}} = 4.5^\circ\text{C}$ and full capital payback in 11 days.
* **Multi-Platform:** [Hugging Face Space](https://huggingface.co/spaces/Yashsh101/baori-parasol) · [GitLab Repository](https://gitlab.com/Yashsh101/baori-parasol)
* **Stack:** `Gemini Vision` · `Gradio ZeroGPU` · `FreeCAD / IS 875 Bylaws` · `IoT / Edge Telemetry`

### 6. [Customer Inquiry Classifier](https://customer-inquiry-classifier.vercel.app/) — Calibrated Support NLP
* **Live Deployment:** [customer-inquiry-classifier.vercel.app](https://customer-inquiry-classifier.vercel.app/) · [Codebase](https://github.com/yashh-stack/customer-inquiry-classifier)
* **Architecture:** Deployed classification service using calibrated support vector machines with probability thresholds, automated queue routing, batch prediction, and human-in-the-loop review routing for ambiguous tickets.
* **Stack:** `scikit-learn` · `CalibratedClassifierCV` · `FastAPI` · `Vercel Serverless`

---

## 🔬 Additional Systems & Experiments

| Project | Summary | Stack |
|---|---|---|
| **[DocuMind AI Copilot](https://github.com/yashh-stack/documind-ai-copilot)** | Document Q&A with PyPDF2 parsing, FAISS vector persistence, OpenRouter inference, and SSE streaming. | `FastAPI` · `FAISS` · `SSE` |
| **[AI Trip Planner](https://github.com/yashh-stack/ai-trip-planner-backend)** | GenAI travel orchestration with Gemini, RAG-grounded itinerary synthesis, and async worker queues. | `Gemini` · `TypeScript` · `React` · `Docker` |
| **[ATS Autopsy & Impact Sniper v2.0](https://ai.studio/apps/974e1727-cc7b-478d-8876-431b5a31e552)** | Deterministic career intelligence workspace with real-time heuristic XYZ bullet auditing, dual-mode screener audits, and proof-of-work pitch synthesis. | `React 19` · `TypeScript` · `Vite` · `Playwright` |
| **[Document Clustering & Topic Modeling](https://document-clustering-topic-modeling-fckmphgfctfun5zxdxuor3.streamlit.app/)** | Unsupervised NLP pipeline with TF-IDF, KMeans, LDA, and silhouette/Davies-Bouldin evaluation. | `scikit-learn` · `Streamlit` · `NLTK` |
| **[Creator RAG](https://github.com/yashh-stack/creator-rag-system)** | Multi-platform video analytics chatbot comparing YouTube/Instagram content with LangGraph state machines. | `LangGraph` · `FastAPI` · `ChromaDB` |
| **[Fraud Detection Model](https://github.com/yashh-stack/fraud-detection-model)** | Imbalanced classification scaffold with synthetic generation, threshold-aware PR-AUC evaluation, and tests. | `scikit-learn` · `FastAPI` · `Pytest` |

---

## 🏆 Competitions & Verified Milestones

* **Google Startup Buildathon (Nov 2026):** Built TraceOps AI Engine, a deterministic sub-15ms non-autoregressive CPU circuit-breaker for LLM runtimes (Google DeepMind x Cloud India 2026).
* **Google Cloud AI Builder Cup 2026 (Oct 2026):** Official Submission for TraceOps Multimodal SRE Engine (Enterprise Productivity Track) on Cloud Run.
* **Unstop x LinkedIn Get Unstoppable (Oct 2026):** Active Ranked Competitor recognized nationwide for continuous high-velocity engineering and autonomous system delivery.
* **DTU SEVA First Innovation Challenge (Sep 2026):** Stage 2 National Prototype (`REG-004-OP`) for AeroBaori OS microclimate canopy.
* **India Runs 2026 (Sep 2026):** Solo Finalist · Redrob AI × Hack2Skill Track 1 Data & AI Challenge (RedRob Ranker).
* **Google Fund My Crazy 2.0 (Sep 2026):** Top 50 National Recognition for AeroBaori OS climate-tech concept.
* **Google Gen AI Exchange:** Top National Submission for AI Trip Planner (Gemini orchestration + RAG).
* **PyPI Package Author:** Published production package `video-mcp` for agentic video workflows.
* **Handshake AI Fellow (Sep 2026–Present):** Benchmark and evaluation task designer for frontier lab partners.
* **Academic Foundation:** MCA in Computer Science, 7.7 CGPA (2024–26, RTU) · BCA in Computer Science, 7.0 CGPA (2020–23, Singhania University).

---

## 🛠️ Production Stack

```text
Languages & Frameworks : Python · TypeScript · JavaScript (ES6+) · FastAPI · Next.js · React
Systems & Reliability   : OpenTelemetry · Google Cloud Run · Docker · Cloud Firestore · PostgreSQL / pgvector
AI & Retrieval          : Gemini 1.5 Pro · FastMCP · Sentence-Transformers · BM25 · FAISS · Chroma · LangGraph
Classical ML & Ops      : scikit-learn · XGBoost · Pandas · NumPy · Pytest · GitHub Actions · Vercel
```

---

## 💻 Local Replication & Development

The portfolio is built as a zero-dependency static engine adhering to W3C standards with semantic HTML, a scoped CSS system, hardware-accelerated transforms, and progressive enhancement:

```bash
# Clone the repository
git clone https://github.com/yashh-stack/portfolio.git
cd portfolio

# Spin up local development server
python -m http.server 8000
```

Navigate to `http://localhost:8000`. Fully compatible with `prefers-reduced-motion` and deployable to Vercel, GitHub Pages, or Cloudflare Pages with zero build configuration.

---

<div align="center">
  <sub>© 2026 Yash Sharma · Deterministic Systems. Relentless Momentum.</sub>
</div>
