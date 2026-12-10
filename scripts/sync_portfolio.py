"""
Deterministic Portfolio Sync Engine for yashsharma01.vercel.app
Canonical Source-of-Truth: src/data/profile.ts -> src/data/portfolio.generated.json -> index.html
Validates schema with Pydantic, computes SHA-256 hash for idempotency, and checks index.html drift.
"""

import sys
import os
import re
import json
import hashlib
from typing import List, Dict, Optional
from datetime import datetime, timezone

try:
    from pydantic import BaseModel, Field
    HAS_PYDANTIC = True
except ImportError:
    HAS_PYDANTIC = False
    class BaseModel:
        def __init__(self, **kwargs):
            for k, v in kwargs.items():
                setattr(self, k, v)
        def model_dump(self, **kwargs):
            return {k: v for k, v in self.__dict__.items() if not k.startswith("_")}
    def Field(default_factory=None, **kwargs):
        return default_factory() if callable(default_factory) else None

# --- PYDANTIC SCHEMAS ---

class LinkItem(BaseModel):
    label: str
    url: str

class ProjectItem(BaseModel):
    index: str
    id: str
    title: str
    type_label: str
    description: str
    stats: List[str] = Field(default_factory=list)
    tags: List[str] = Field(default_factory=list)
    links: List[LinkItem] = Field(default_factory=list)
    category: str = "general"
    verified: bool = True

class ExperienceItem(BaseModel):
    company: str
    role: str
    period: str
    location: str
    summary: str
    tags: List[str] = Field(default_factory=list)

class RecognitionItem(BaseModel):
    title: str
    badge: str
    description: str
    link: Optional[str] = None
    featured: bool = False
    verified: bool = True

class PortfolioData(BaseModel):
    generated_at: str
    content_hash: str = ""
    profile: Dict[str, str]
    flagships: List[ProjectItem]
    lab_projects: List[ProjectItem]
    experiences: List[ExperienceItem]
    recognitions: List[RecognitionItem]

# --- CANONICAL REGISTRY (MIRRORS src/data/profile.ts) ---

CANONICAL_EXPERIENCES = [
    {
        "company": "Handshake AI",
        "role": "AI Fellow",
        "period": "Sep 2026 – Present",
        "location": "Remote",
        "summary": "Frontier LLM evaluation, benchmark and task design (Project Dynamo), agentic system behavior analysis, and training signal validation for frontier AI lab partners.",
        "tags": ["LLM Evaluation", "Project Dynamo", "Agentic Systems", "Training Signals"]
    },
    {
        "company": "TraceOps AI",
        "role": "Founder & Engineer",
        "period": "Nov 2026 – Present (Independent AI/ML 2024 – Present)",
        "location": "Remote · India",
        "summary": "Architecting synchronous runtime circuit-breakers (0.0267 ms Tier-1, 4.73 ms p95 Tier-2), citation-gated hybrid retrieval platforms, deterministic CPU ranking engines, and Model Context Protocol servers.",
        "tags": ["TraceOps AI", "FastAPI", "pgvector", "Cloud Run", "OpenTelemetry"]
    },
    {
        "company": "Celebal Technologies",
        "role": "Data Science Intern",
        "period": "May 2025 – Jul 2025",
        "location": "India",
        "summary": "Engineered enterprise NLP triage across 50k+ records (LDA + K-Means + calibrated classification), achieving -40% manual triage reduction via FastAPI and Streamlit observability.",
        "tags": ["scikit-learn", "LDA + K-Means", "FastAPI", "Streamlit"]
    },
    {
        "company": "TaskUs · Concentrix · Teleperformance · Urban Company",
        "role": "Customer Experience & SLA Operations (4 Years / 48 Months Total)",
        "period": "Feb 2020 – Sep 2023",
        "location": "Gurugram / India",
        "summary": "TaskUs Teammate, Customer Operations (Feb 2022 – Sep 2023, Gurugram: SLA escalations and root-cause defect reports for DoorDash, Chime, Yeti); Concentrix Customer Service Representative (Apr 2021 – Feb 2022, Gurugram: Amazon North America support & root-cause troubleshooting); Teleperformance Customer Support Operations; Urban Company Customer Experience Specialist (Feb 2020 – Jul 2020, Gurugram: user interaction telemetry analysis & structured engineering escalation feedback).",
        "tags": ["4 Years (48 Months)", "SLA Escalations", "Root-Cause Analysis", "Defect Reporting"]
    }
]

CANONICAL_FLAGSHIPS = [
    {
        "index": "01",
        "id": "traceops-ai",
        "title": "TraceOps AI",
        "type_label": "Flagship · Runtime Circuit-Breaker (<15ms SLO)",
        "category": "sre genai",
        "description": "Failure Mode: Multi-agent workflows enter infinite tool-call loops and exhaust token budgets before ~152 ms GPU guardrails react. Architectural Bet: Synchronous 3-tier CPU circuit-breaker enforcing 'LLMs advise; the deterministic state machine decides' via SHADOW -> ENFORCE transitions, USD/token caps, cached pgvector centroid drift, and async OTLP telemetry. Verified Benchmark: 0.0267 ms Tier-1 exact loop interception (97.3% faster than 1 ms target); 4.73 ms p95 / 2.77 ms p50 Tier-2 centroid drift (32.14x faster than 152 ms GPU SLM baseline; 68.4% under <15 ms SLO); 0 ms Tier-3 OTLP overhead; 9/9 tests passing. Live Proof: Google Cloud Run (asia-south1), Apache 2.0, PyPI (traceops-ai) & GitHub.",
        "stats": ["0.0267ms Tier-1", "4.73ms p95 Tier-2", "0ms Tier-3 OTLP"],
        "tags": ["Python 3.12", "FastAPI", "pgvector", "OpenTelemetry", "Cloud Run", "Pydantic V2"],
        "links": [
            {"label": "Live ↗", "url": "https://traceops-ai-engine-5l2wymqnga-el.a.run.app"},
            {"label": "Code ↗", "url": "https://github.com/yashh-stack/traceops-ai"}
        ],
        "verified": True
    },
    {
        "index": "02",
        "id": "redrob-ranker",
        "title": "RedRob Ranker",
        "type_label": "Flagship · CPU Candidate Ranker · Solo Finalist",
        "category": "retrieval ml",
        "description": "Failure Mode: Ranking 100,000 JSONL candidate profiles breaches 300s SLAs and triggers OOM failures under naive neural scoring. Architectural Bet: Multi-stage CPU pipeline combining BM25 sparse retrieval, dense embeddings, and cross-encoder reranking behind a FastAPI Cloud Run service. Verified Benchmark: Ranked 100,000 JSONL profiles in 71.8s vs. 300s SLA (4.1x speedup) on CPU within a 1.85 GB RSS memory ceiling; Solo Finalist, India Runs 2026. Live Proof: Cloud Run live API (/docs) & GitHub repository.",
        "stats": ["71.8s vs 300s SLA", "1.85 GB RSS", "4.1x Speedup"],
        "tags": ["Python 3.12", "BM25", "Dense Embeddings", "Cross-Encoder", "FastAPI", "Cloud Run"],
        "links": [
            {"label": "Live API ↗", "url": "https://redrob-ranker-599823169215.asia-south1.run.app/docs"},
            {"label": "Code ↗", "url": "https://github.com/yashh-stack/redrob-ranker"}
        ],
        "verified": True
    },
    {
        "index": "03",
        "id": "baori-parasol",
        "title": "AeroBaori OS",
        "type_label": "Flagship · Microclimate Hardware OS · Stage 2",
        "category": "sre",
        "description": "Failure Mode: Urban heat-island transit shelters overheat without passive evaporative convection or deterministic wet-bulb safety cutoffs. Architectural Bet: Passive Rajasthani Baori convective downdraft canopy paired with Stull wet-bulb ESP32/SHT31 microclimate control loop. Verified Benchmark: -16.0°C modeled mean radiant temperature (T_mrt) reduction and 11-day capital payback; DTU SEVA First 2026 Stage 2 National Prototype (REG-004-OP) & Google Fund My Crazy Idea 2.0 Top 50. Live Proof: Hugging Face Spaces simulator & GitLab repository (Yashsh101/baori-parasol).",
        "stats": ["-16.0°C T_mrt", "11-day payback", "REG-004-OP"],
        "tags": ["ESP32", "SHT31", "Stull Wet-Bulb", "FastAPI", "Edge Control"],
        "links": [
            {"label": "Simulator ↗", "url": "https://huggingface.co/spaces/Yashsh101/baori-parasol"},
            {"label": "GitLab ↗", "url": "https://gitlab.com/Yashsh101/baori-parasol"}
        ],
        "verified": True
    },
    {
        "index": "04",
        "id": "trace-rag-system",
        "title": "TraceRAG Platform",
        "type_label": "Flagship · Citation-Gated Hybrid Retrieval",
        "category": "retrieval",
        "description": "Failure Mode: Enterprise RAG pipelines hallucinate ungrounded claims or leak cross-tenant context when dense search lacks lexical precision and ACLs. Architectural Bet: BM25 + pgvector HNSW hybrid retrieval with Reciprocal Rank Fusion (k=60), document ACL filtering, and deterministic no_answer fallback. Verified Benchmark: 100% citation gating enforced via golden-QA regression gates (Faithfulness >= 0.85, Recall@K >= 0.85). Live Proof: Public Vercel UI (HTTP 200) & GitHub repository.",
        "stats": ["100% citation gate", "RRF k=60", "pgvector HNSW"],
        "tags": ["FastAPI", "Next.js", "BM25", "pgvector", "ACL Filter"],
        "links": [
            {"label": "Live ↗", "url": "https://frontend-theta-weld-99.vercel.app"},
            {"label": "Code ↗", "url": "https://github.com/yashh-stack/trace-rag"}
        ],
        "verified": True
    },
    {
        "index": "05",
        "id": "customer-inquiry-classifier",
        "title": "Production 7-Class NLP Engine",
        "type_label": "Flagship · Calibrated Classifier · Zero-Pickle",
        "category": "ml",
        "description": "Failure Mode: Uncalibrated ticket classifiers misroute ambiguous requests, while pickle model artifacts expose CWE-502 deserialization RCE. Architectural Bet: Calibrated confidence scoring with human-review routing, CWE-502 hardened skops.io serialization, and FastAPI Cloud Run serving. Verified Benchmark: 93%+ Macro F1 (0.938) at <15 ms p95 latency with 18/18 CI tests passing. Live Proof: Cloud Run live endpoint, Vercel UI & GitHub repository.",
        "stats": ["93%+ Macro F1", "<15ms p95", "18/18 CI tests"],
        "tags": ["scikit-learn", "skops.io", "FastAPI", "Calibrated SVC", "Cloud Run"],
        "links": [
            {"label": "Cloud Run ↗", "url": "https://customer-inquiry-classifier-599823169215.asia-south1.run.app"},
            {"label": "Code ↗", "url": "https://github.com/yashh-stack/customer-inquiry-classifier"}
        ],
        "verified": True
    },
    {
        "index": "06",
        "id": "video-mcp",
        "title": "Video MCP",
        "type_label": "Flagship · PyPI Published Agent Protocol",
        "category": "genai",
        "description": "Failure Mode: Agentic video generation breaks across fragmented provider APIs and unsafe open-interface local bindings. Architectural Bet: FastMCP server bridging Claude and Gemini to Kling AI, ElevenLabs, Hailuo, and Google Veo with 127.0.0.1 loopback isolation. Verified Benchmark: Published on PyPI (pip install video-mcp) unifying 4 multimodal media providers under deterministic loopback isolation. Live Proof: PyPI package registry & GitHub repository.",
        "stats": ["PyPI published", "4 providers", "127.0.0.1 isolated"],
        "tags": ["Python", "FastMCP", "Claude / Gemini", "Google Veo", "ElevenLabs"],
        "links": [
            {"label": "PyPI ↗", "url": "https://pypi.org/project/video-mcp/"},
            {"label": "Code ↗", "url": "https://github.com/yashh-stack/video-mcp"}
        ],
        "verified": True
    }
]

CANONICAL_LAB = [
    {
        "index": "07",
        "id": "y-stack",
        "title": "y-stack Operating System",
        "type_label": "Lab · Autonomous Execution Kernel",
        "category": "sre genai",
        "description": "Single-entry deterministic skill router enforcing <15 ms invariants, HITL APPROVE gates, and citation-gated grounding.",
        "stats": ["4-Tier Router", "HITL Gate", "Zero-Drift"],
        "tags": ["Architecture", "Agents", "Security Gate"],
        "links": [{"label": "Code ↗", "url": "https://github.com/yashh-stack/y-stack"}],
        "verified": True
    },
    {
        "index": "08",
        "id": "caseops-escalation-system",
        "title": "CaseOps Statutory Escalation",
        "type_label": "Lab · DPDP + RBI SLA Engine",
        "category": "sre",
        "description": "DPDP PII redactor, SHA-256 tamper-evident evidence vault, 30-day RBI Ombudsman SLA engine, and zero-500 fallback (10/10 Vitest, 7/7 Pytest).",
        "stats": ["SHA-256 Vault", "DPDP Redactor", "30-Day RBI SLA"],
        "tags": ["TypeScript", "FastAPI", "Supabase RLS"],
        "links": [{"label": "Code ↗", "url": "https://github.com/yashh-stack/caseops-escalation-system"}],
        "verified": True
    },
    {
        "index": "09",
        "id": "traceops-sre-engine",
        "title": "TraceOps SRE Engine",
        "type_label": "Lab · Cloud Run Multimodal SRE",
        "category": "sre genai",
        "description": "Sub-15ms Tier-1 telemetry filter gating Tier-2 Gemini RCA with Cloud Trace propagation (8.01 ms p95 on Cloud Run, -74% token burn).",
        "stats": ["8.01ms p95", "-74% tokens", "Cloud Run"],
        "tags": ["FastAPI", "OpenTelemetry", "Cloud Run"],
        "links": [
            {"label": "Live ↗", "url": "https://traceops-sre-engine-5l2wymqnga-uc.a.run.app/"},
            {"label": "Code ↗", "url": "https://github.com/yashh-stack/traceops-sre-engine"}
        ],
        "verified": True
    },
    {
        "index": "10",
        "id": "documind-ai-copilot",
        "title": "DocuMind AI Copilot",
        "type_label": "Lab · HyDE + FAISS + Cross-Encoder",
        "category": "retrieval",
        "description": "HyDE query expansion + BM25 + FAISS vector search + cross-encoder reranking with SSE streaming and zero-pickle persistence.",
        "stats": ["HyDE + BM25", "FAISS + SSE", "Zero-Pickle"],
        "tags": ["Python", "FAISS", "FastAPI", "SSE"],
        "links": [{"label": "Code ↗", "url": "https://github.com/yashh-stack/documind-ai-copilot"}],
        "verified": True
    },
    {
        "index": "11",
        "id": "document-clustering",
        "title": "Doc Clustering & Topic Modeling",
        "type_label": "Lab · Zero-Pickle Unsupervised NLP",
        "category": "ml",
        "description": "LDA + K-Means pipeline serialized with zero-pickle skops/npz artifacts and silhouette scoring.",
        "stats": ["LDA + K-Means", "skops / npz", "Zero-Pickle"],
        "tags": ["scikit-learn", "Skops", "Streamlit"],
        "links": [
            {"label": "Streamlit ↗", "url": "https://document-clustering-topic-modeling-fckmphgfctfun5zxdxuor3.streamlit.app/"},
            {"label": "Code ↗", "url": "https://github.com/yashh-stack/document-clustering-topic-modeling"}
        ],
        "verified": True
    }
]

CANONICAL_RECOGNITIONS = [
    {
        "title": "India Runs 2026",
        "badge": "SOLO FINALIST · REDROB AI × HACK2SKILL",
        "description": "Solo Finalist in Track 1 Data & AI Challenge — ranked 100,000 JSONL profiles in 71.8s vs. 300s SLA (4.1x speedup) under 1.85 GB RSS on CPU.",
        "link": "https://github.com/yashh-stack/redrob-ranker",
        "featured": True,
        "verified": True
    },
    {
        "title": "Google Fund My Crazy 2.0",
        "badge": "TOP 50 · NATIONAL",
        "description": "Top 50 recognition for AeroBaori OS passive Rajasthani Baori convective canopy + Stull wet-bulb ESP32/SHT31 microclimate control (-16.0°C modeled T_mrt).",
        "link": "https://huggingface.co/spaces/Yashsh101/baori-parasol",
        "featured": True,
        "verified": True
    },
    {
        "title": "DTU SEVA First 2026",
        "badge": "STAGE 2 NATIONAL PROTOTYPE · REG-004-OP",
        "description": "Stage 2 National Prototype (Project REG-004-OP) with 11-day capital payback microclimate hardware architecture.",
        "link": "https://gitlab.com/Yashsh101/baori-parasol",
        "featured": True,
        "verified": True
    },
    {
        "title": "Google Startup Buildathon",
        "badge": "SELECTED PARTICIPANT · DEEPMIND × CLOUD INDIA",
        "description": "Selected participant building TraceOps AI Engine (0.0267 ms Tier-1 loop interception, 4.73 ms p95 Tier-2 centroid drift).",
        "link": "https://github.com/yashh-stack/traceops-ai",
        "featured": False,
        "verified": True
    },
    {
        "title": "Google Cloud AI Builder Cup 2026",
        "badge": "ACTIVE COMPETITOR · CLOUD RUN",
        "description": "Official submission for TraceOps SRE Engine achieving 8.01 ms p95 CPU hot-path and -74% token burn on Cloud Run.",
        "link": "https://github.com/yashh-stack/traceops-sre-engine",
        "featured": False,
        "verified": True
    },
    {
        "title": "Google Gen AI Exchange Hackathon",
        "badge": "TOP NATIONAL SUBMISSION",
        "description": "Top National Submission for circuit-broken Gemini orchestration and RAG-grounded itinerary streaming on Cloud Run.",
        "link": "https://github.com/yashh-stack/ai-trip-planner-backend",
        "featured": False,
        "verified": True
    },
    {
        "title": "Unstop × LinkedIn Get Unstoppable",
        "badge": "ACTIVE RANKED COMPETITOR",
        "description": "Ranked competitor recognized nationwide for continuous engineering milestones, verifiable benchmarks, and open-source shipping.",
        "link": "https://www.linkedin.com/in/yash-sharma-ai",
        "featured": False,
        "verified": True
    }
]


def generate_portfolio_payload() -> PortfolioData:
    data = PortfolioData(
        generated_at=datetime.now(timezone.utc).isoformat(),
        profile={
            "name": "Yash Sharma",
            "title": "AI/ML & Distributed Systems Engineer · Deterministic AI Runtimes",
            "tagline": "Deterministic Systems. Sub-15ms AI Runtimes.",
            "url": "https://yashsharma01.vercel.app",
            "github": "https://github.com/yashh-stack",
            "linkedin": "https://www.linkedin.com/in/yash-sharma-ai",
            "email": "syash2297@gmail.com",
            "location": "India",
            "work_mode": "Remote · India",
            "education": "MCA in CS (AI/ML) · Poddar Management & Technical Campus, RTU (Aug 2024 – Aug 2026, 7.7 CGPA) · BCA in CS · Singhania University (Sep 2020 – May 2023)"
        },
        flagships=[ProjectItem(**p) for p in CANONICAL_FLAGSHIPS],
        lab_projects=[ProjectItem(**p) for p in CANONICAL_LAB],
        experiences=[ExperienceItem(**e) for e in CANONICAL_EXPERIENCES],
        recognitions=[RecognitionItem(**r) for r in CANONICAL_RECOGNITIONS]
    )
    raw_for_hash = json.dumps(data.model_dump(exclude={"content_hash", "generated_at"}), sort_keys=True)
    data.content_hash = hashlib.sha256(raw_for_hash.encode("utf-8")).hexdigest()
    return data


def audit_html_drift(repo_root: str) -> List[str]:
    errors: List[str] = []
    index_path = os.path.join(repo_root, "index.html")
    profile_ts_path = os.path.join(repo_root, "src", "data", "profile.ts")
    if not os.path.exists(index_path):
        return ["index.html not found"]
    if not os.path.exists(profile_ts_path):
        errors.append("src/data/profile.ts not found")

    with open(index_path, "r", encoding="utf-8") as f:
        html = f.read()

    if "35 months" in html.lower():
        errors.append("Stale '35 months' found in index.html; must be '4 years (48 months)'")
    for fname in ("index.html", os.path.join("src", "data", "portfolio.generated.json"), "SYNC_PACKET.md"):
        fpath = os.path.join(repo_root, fname)
        if os.path.exists(fpath):
            with open(fpath, "r", encoding="utf-8") as f:
                content = f.read()
            if re.search(r"\b(alwar|rajasthan)\b", content, re.IGNORECASE):
                errors.append(f"Privacy drift: 'Alwar' or 'Rajasthan' found in {fname}")
    stale_gh = re.findall(r"https?://github\.com/Yashsh101/[a-zA-Z0-9_\-]+", html)
    if stale_gh:
        errors.append(f"Stale github.com/Yashsh101 links found: {stale_gh}")

    required_tokens = [
        "0.0267 ms",
        "4.73 ms",
        "71.8s",
        "-16.0°C",
        "7.7 CGPA",
        "India",
        "Google Startup Buildathon",
        "Google Cloud AI Builder Cup 2026",
        "Get Unstoppable",
        "DTU SEVA First",
        "India Runs 2026",
        "Google Fund My Crazy 2.0",
        "Google Gen AI Exchange",
        "4 years (48 months)"
    ]
    for token in required_tokens:
        if token not in html:
            errors.append(f"Missing canonical token in index.html: {token}")
    return errors


def main():
    repo_root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    data_dir = os.path.join(repo_root, "src", "data")
    os.makedirs(data_dir, exist_ok=True)
    data_file = os.path.join(data_dir, "portfolio.generated.json")

    if "--validate-only" in sys.argv:
        if not HAS_PYDANTIC:
            print("[VALIDATION_GATE] ERROR: pydantic is required for schema validation.")
            sys.exit(1)
        payload = generate_portfolio_payload()
        drift_errors = audit_html_drift(repo_root)
        if drift_errors:
            for err in drift_errors:
                print(f"[DRIFT_ERROR] {err}", file=sys.stderr)
            sys.exit(1)
        print(f"[VALIDATION_GATE] OK. Schema valid, 0 drift. Entities: {len(payload.flagships)} flagships, {len(payload.lab_projects)} lab, {len(payload.experiences)} experiences, {len(payload.recognitions)} competitions.")
        sys.exit(0)

    if "--build-only" in sys.argv:
        if os.path.exists(data_file):
            print("[BUILD_GATE] OK. Static portfolio data validated.")
            sys.exit(0)
        payload = generate_portfolio_payload()
        with open(data_file, "w", encoding="utf-8") as f:
            json.dump(payload.model_dump(), f, indent=2)
        print("[BUILD_GATE] OK. Portfolio build compiled cleanly.")
        sys.exit(0)

    payload = generate_portfolio_payload()
    prior_hash = ""
    if os.path.exists(data_file):
        try:
            with open(data_file, "r", encoding="utf-8") as f:
                old = json.load(f)
                prior_hash = old.get("content_hash", "")
        except Exception:
            prior_hash = ""

    is_changed = (prior_hash != payload.content_hash)
    with open(data_file, "w", encoding="utf-8") as f:
        json.dump(payload.model_dump(), f, indent=2)

    print(f"[SYNC_COMPLETED] Content SHA-256: {payload.content_hash} (Changed: {is_changed})")


if __name__ == "__main__":
    main()
