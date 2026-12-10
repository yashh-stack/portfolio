export interface LinkItem {
  label: string;
  url: string;
}

export interface ProjectEntry {
  index: string;
  id: string;
  title: string;
  typeLabel: string;
  category: 'sre' | 'retrieval' | 'ml' | 'genai' | 'sre genai' | 'retrieval ml';
  failureMode: string;
  architecturalBet: string;
  verifiedBenchmark: string;
  liveProof: string;
  stats: string[];
  tags: string[];
  links: LinkItem[];
  verified: boolean;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  tags: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: string;
}

export interface CompetitionEntry {
  id: string;
  title: string;
  badge: string;
  project: string;
  description: string;
  link: string;
  featured: boolean;
}

export interface CanonicalProfile {
  identity: {
    name: string;
    title: string;
    tagline: string;
    location: string;
    workMode: string;
    portfolio: string;
    github: string;
    linkedin: string;
    email: string;
    pypi: string[];
    bio50Words: string;
  };
  education: EducationEntry[];
  experiences: ExperienceEntry[];
  flagships: ProjectEntry[];
  labProjects: ProjectEntry[];
  competitions: CompetitionEntry[];
}

export const PROFILE: CanonicalProfile = {
  identity: {
    name: 'Yash Sharma',
    title: 'AI/ML & Distributed Systems Engineer · Deterministic AI Runtimes',
    tagline: 'Deterministic Systems. Sub-15ms AI Runtimes.',
    location: 'India',
    workMode: 'Remote · India',
    portfolio: 'https://yashsharma01.vercel.app',
    github: 'https://github.com/yashh-stack',
    linkedin: 'https://www.linkedin.com/in/yash-sharma-ai',
    email: 'syash2297@gmail.com',
    pypi: ['video-mcp', 'traceops-ai'],
    bio50Words:
      'Yash Sharma is an AI/ML & Distributed Systems Engineer (Handshake AI Fellow, Founder at TraceOps AI, MCA 7.7 CGPA). Backed by 4 years (48 months) in SLA escalations and RCA ops, he builds <15ms runtime circuit-breakers (0.0267 ms Tier-1, 4.73 ms p95 Tier-2), citation-gated RAG, and CPU ranking engines.',
  },
  education: [
    {
      degree: 'MCA in Computer Science (AI/ML)',
      institution: 'Poddar Management & Technical Campus (PMTC), Rajasthan Technical University (RTU)',
      period: 'Aug 2024 – Aug 2026',
      status: 'Completed · 7.7 CGPA',
    },
    {
      degree: 'BCA in Computer Science',
      institution: 'Singhania University',
      period: 'Sep 2020 – May 2023',
      status: 'Completed',
    },
  ],
  experiences: [
    {
      company: 'Handshake AI',
      role: 'AI Fellow',
      period: 'Sep 2026 – Present',
      location: 'Remote',
      summary:
        'Frontier LLM evaluation, benchmark and task design (Project Dynamo), agentic system behavior analysis, and training signal validation for frontier AI lab partners.',
      tags: ['LLM Evaluation', 'Project Dynamo', 'Agentic Systems', 'Training Signals'],
    },
    {
      company: 'TraceOps AI',
      role: 'Founder & Engineer',
      period: 'Nov 2026 – Present (Independent AI/ML 2024 – Present)',
      location: 'Remote · India',
      summary:
        'Architecting synchronous runtime circuit-breakers (0.0267 ms Tier-1, 4.73 ms p95 Tier-2), citation-gated hybrid retrieval platforms, deterministic CPU ranking engines, and Model Context Protocol servers.',
      tags: ['TraceOps AI', 'FastAPI', 'pgvector', 'Cloud Run', 'OpenTelemetry'],
    },
    {
      company: 'Celebal Technologies',
      role: 'Data Science Intern',
      period: 'May 2025 – Jul 2025',
      location: 'India',
      summary:
        'Engineered enterprise NLP triage across 50k+ records (LDA + K-Means + calibrated classification), achieving -40% manual triage reduction via FastAPI and Streamlit observability.',
      tags: ['scikit-learn', 'LDA + K-Means', 'FastAPI', 'Streamlit'],
    },
    {
      company: 'TaskUs · Concentrix · Teleperformance · Urban Company',
      role: 'Customer Experience & SLA Operations (4 Years / 48 Months Total)',
      period: 'Feb 2020 – Sep 2023',
      location: 'Gurugram / India',
      summary:
        'TaskUs Teammate, Customer Operations (Feb 2022 – Sep 2023, Gurugram: SLA escalations and root-cause defect reports for DoorDash, Chime, Yeti); Concentrix Customer Service Representative (Apr 2021 – Feb 2022, Gurugram: Amazon North America support & root-cause troubleshooting); Teleperformance Customer Support Operations; Urban Company Customer Experience Specialist (Feb 2020 – Jul 2020, Gurugram: user interaction telemetry analysis & structured engineering escalation feedback).',
      tags: ['4 Years (48 Months)', 'SLA Escalations', 'Root-Cause Analysis', 'Defect Reporting'],
    },
  ],
  flagships: [
    {
      index: '01',
      id: 'traceops-ai',
      title: 'TraceOps AI',
      typeLabel: 'Flagship · Runtime Circuit-Breaker (<15ms SLO)',
      category: 'sre genai',
      failureMode:
        'Multi-agent workflows enter infinite tool-call loops and exhaust token budgets before ~152 ms GPU guardrails react.',
      architecturalBet:
        'Synchronous 3-tier CPU circuit-breaker enforcing "LLMs advise; the deterministic state machine decides" via SHADOW -> ENFORCE transitions, USD/token caps, cached pgvector centroid drift, and async OTLP telemetry.',
      verifiedBenchmark:
        '0.0267 ms Tier-1 exact loop interception (97.3% faster than 1 ms target); 4.73 ms p95 / 2.77 ms p50 Tier-2 centroid drift (32.14x faster than 152 ms GPU SLM baseline; 68.4% under <15 ms SLO); 0 ms Tier-3 OTLP overhead; 9/9 tests passing.',
      liveProof: 'Google Cloud Run (asia-south1), Apache 2.0, PyPI (traceops-ai) & GitHub.',
      stats: ['0.0267ms Tier-1', '4.73ms p95 Tier-2', '0ms Tier-3 OTLP'],
      tags: ['Python 3.12', 'FastAPI', 'pgvector', 'OpenTelemetry', 'Cloud Run', 'Pydantic V2'],
      links: [
        { label: 'Live ↗', url: 'https://traceops-ai-engine-5l2wymqnga-el.a.run.app' },
        { label: 'Code ↗', url: 'https://github.com/yashh-stack/traceops-ai' },
      ],
      verified: true,
    },
    {
      index: '02',
      id: 'redrob-ranker',
      title: 'RedRob Ranker',
      typeLabel: 'Flagship · CPU Candidate Ranker · Solo Finalist',
      category: 'retrieval ml',
      failureMode:
        'Ranking 100,000 JSONL candidate profiles breaches 300s SLAs and triggers OOM failures under naive neural scoring.',
      architecturalBet:
        'Multi-stage CPU pipeline combining BM25 sparse retrieval, dense embeddings, and cross-encoder reranking behind a FastAPI Cloud Run service.',
      verifiedBenchmark:
        'Ranked 100,000 JSONL profiles in 71.8s vs. 300s SLA (4.1x speedup) on CPU within a 1.85 GB RSS memory ceiling; Solo Finalist, India Runs 2026.',
      liveProof: 'Cloud Run live API (/docs) & GitHub repository.',
      stats: ['71.8s vs 300s SLA', '1.85 GB RSS', '4.1x Speedup'],
      tags: ['Python 3.12', 'BM25', 'Dense Embeddings', 'Cross-Encoder', 'FastAPI', 'Cloud Run'],
      links: [
        { label: 'Live API ↗', url: 'https://redrob-ranker-599823169215.asia-south1.run.app/docs' },
        { label: 'Code ↗', url: 'https://github.com/yashh-stack/redrob-ranker' },
      ],
      verified: true,
    },
    {
      index: '03',
      id: 'baori-parasol',
      title: 'AeroBaori OS',
      typeLabel: 'Flagship · Microclimate Hardware OS · Stage 2',
      category: 'sre',
      failureMode:
        'Urban heat-island transit shelters overheat without passive evaporative convection or deterministic wet-bulb safety cutoffs.',
      architecturalBet:
        'Passive Rajasthani Baori convective downdraft canopy paired with Stull wet-bulb ESP32/SHT31 microclimate control loop.',
      verifiedBenchmark:
        '-16.0°C modeled mean radiant temperature (T_mrt) reduction and 11-day capital payback; DTU SEVA First 2026 Stage 2 National Prototype (REG-004-OP) & Google Fund My Crazy Idea 2.0 Top 50.',
      liveProof: 'Hugging Face Spaces simulator & GitLab repository (Yashsh101/baori-parasol).',
      stats: ['-16.0°C T_mrt', '11-day payback', 'REG-004-OP'],
      tags: ['ESP32', 'SHT31', 'Stull Wet-Bulb', 'FastAPI', 'Edge Control'],
      links: [
        { label: 'Simulator ↗', url: 'https://huggingface.co/spaces/Yashsh101/baori-parasol' },
        { label: 'GitLab ↗', url: 'https://gitlab.com/Yashsh101/baori-parasol' },
      ],
      verified: true,
    },
    {
      index: '04',
      id: 'trace-rag-system',
      title: 'TraceRAG Platform',
      typeLabel: 'Flagship · Citation-Gated Hybrid Retrieval',
      category: 'retrieval',
      failureMode:
        'Enterprise RAG pipelines hallucinate ungrounded claims or leak cross-tenant context when dense search lacks lexical precision and ACLs.',
      architecturalBet:
        'BM25 + pgvector HNSW hybrid retrieval with Reciprocal Rank Fusion (k=60), document ACL filtering, and deterministic no_answer fallback.',
      verifiedBenchmark:
        '100% citation gating enforced via golden-QA regression gates (Faithfulness >= 0.85, Recall@K >= 0.85).',
      liveProof: 'Public Vercel UI (HTTP 200) & GitHub repository.',
      stats: ['100% citation gate', 'RRF k=60', 'pgvector HNSW'],
      tags: ['FastAPI', 'Next.js', 'BM25', 'pgvector', 'ACL Filter'],
      links: [
        { label: 'Live ↗', url: 'https://frontend-theta-weld-99.vercel.app' },
        { label: 'Code ↗', url: 'https://github.com/yashh-stack/trace-rag' },
      ],
      verified: true,
    },
    {
      index: '05',
      id: 'customer-inquiry-classifier',
      title: 'Production 7-Class NLP Engine',
      typeLabel: 'Flagship · Calibrated Classifier · Zero-Pickle',
      category: 'ml',
      failureMode:
        'Uncalibrated ticket classifiers misroute ambiguous requests, while pickle model artifacts expose CWE-502 deserialization RCE.',
      architecturalBet:
        'Calibrated confidence scoring with human-review routing, CWE-502 hardened skops.io serialization, and FastAPI Cloud Run serving.',
      verifiedBenchmark:
        '93%+ Macro F1 (0.938) at <15 ms p95 latency with 18/18 CI tests passing.',
      liveProof: 'Cloud Run live endpoint, Vercel UI & GitHub repository.',
      stats: ['93%+ Macro F1', '<15ms p95', '18/18 CI tests'],
      tags: ['scikit-learn', 'skops.io', 'FastAPI', 'Calibrated SVC', 'Cloud Run'],
      links: [
        { label: 'Cloud Run ↗', url: 'https://customer-inquiry-classifier-599823169215.asia-south1.run.app' },
        { label: 'Code ↗', url: 'https://github.com/yashh-stack/customer-inquiry-classifier' },
      ],
      verified: true,
    },
    {
      index: '06',
      id: 'video-mcp',
      title: 'Video MCP',
      typeLabel: 'Flagship · PyPI Published Agent Protocol',
      category: 'genai',
      failureMode:
        'Agentic video generation breaks across fragmented provider APIs and unsafe open-interface local bindings.',
      architecturalBet:
        'FastMCP server bridging Claude and Gemini to Kling AI, ElevenLabs, Hailuo, and Google Veo with 127.0.0.1 loopback isolation.',
      verifiedBenchmark:
        'Published on PyPI (pip install video-mcp) unifying 4 multimodal media providers under deterministic loopback isolation.',
      liveProof: 'PyPI package registry & GitHub repository.',
      stats: ['PyPI published', '4 providers', '127.0.0.1 isolated'],
      tags: ['Python', 'FastMCP', 'Claude / Gemini', 'Google Veo', 'ElevenLabs'],
      links: [
        { label: 'PyPI ↗', url: 'https://pypi.org/project/video-mcp/' },
        { label: 'Code ↗', url: 'https://github.com/yashh-stack/video-mcp' },
      ],
      verified: true,
    },
  ],
  labProjects: [
    {
      index: '07',
      id: 'y-stack',
      title: 'y-stack Operating System',
      typeLabel: 'Lab · Autonomous Execution Kernel',
      category: 'sre genai',
      failureMode: 'Multi-skill agent workflows drift from architectural invariants and lack zero-trust pre-install gates.',
      architecturalBet: 'Single-entry deterministic skill router enforcing <15 ms invariants, HITL APPROVE gates, and citation-gated grounding.',
      verifiedBenchmark: '4-tier dynamic skill discovery + automated security scan gate.',
      liveProof: 'GitHub repository (yashh-stack/y-stack).',
      stats: ['4-Tier Router', 'HITL Gate', 'Zero-Drift'],
      tags: ['Architecture', 'Agents', 'Security Gate'],
      links: [{ label: 'Code ↗', url: 'https://github.com/yashh-stack/y-stack' }],
      verified: true,
    },
    {
      index: '08',
      id: 'caseops-escalation-system',
      title: 'CaseOps Statutory Escalation',
      typeLabel: 'Lab · DPDP + RBI SLA Engine',
      category: 'sre',
      failureMode: 'Financial fraud escalation suffers PII exposure, mutable evidence, and missed 30-day RBI Ombudsman SLAs.',
      architecturalBet: 'DPDP PII redactor, SHA-256 tamper-evident evidence vault, 30-day RBI Ombudsman SLA engine, and zero-500 fallback.',
      verifiedBenchmark: '10/10 Vitest + 7/7 Pytest security boundary tests passing.',
      liveProof: 'GitHub repository.',
      stats: ['SHA-256 Vault', 'DPDP Redactor', '30-Day RBI SLA'],
      tags: ['TypeScript', 'FastAPI', 'Supabase RLS'],
      links: [{ label: 'Code ↗', url: 'https://github.com/yashh-stack/caseops-escalation-system' }],
      verified: true,
    },
    {
      index: '09',
      id: 'traceops-sre-engine',
      title: 'TraceOps SRE Engine',
      typeLabel: 'Lab · Cloud Run Multimodal SRE',
      category: 'sre genai',
      failureMode: 'Forwarding healthy OTel span waterfalls to multimodal LLMs wastes token budget.',
      architecturalBet: 'Sub-15ms Tier-1 telemetry filter gating Tier-2 Gemini RCA with Cloud Trace propagation.',
      verifiedBenchmark: '8.01 ms p95 CPU hot-path on Cloud Run (-74% token burn).',
      liveProof: 'Cloud Run live + GitHub.',
      stats: ['8.01ms p95', '-74% tokens', 'Cloud Run'],
      tags: ['FastAPI', 'OpenTelemetry', 'Cloud Run'],
      links: [
        { label: 'Live ↗', url: 'https://traceops-sre-engine-5l2wymqnga-uc.a.run.app/' },
        { label: 'Code ↗', url: 'https://github.com/yashh-stack/traceops-sre-engine' },
      ],
      verified: true,
    },
    {
      index: '10',
      id: 'documind-ai-copilot',
      title: 'DocuMind AI Copilot',
      typeLabel: 'Lab · HyDE + FAISS + Cross-Encoder',
      category: 'retrieval',
      failureMode: 'Naive RAG fails on vocabulary mismatch and exposes CWE-502 via pickle chunk stores.',
      architecturalBet: 'HyDE query expansion + BM25 + FAISS vector search + cross-encoder reranking with SSE streaming and zero-pickle persistence.',
      verifiedBenchmark: 'CWE-502 eliminated; upload route pytest suite passing.',
      liveProof: 'GitHub repository.',
      stats: ['HyDE + BM25', 'FAISS + SSE', 'Zero-Pickle'],
      tags: ['Python', 'FAISS', 'FastAPI', 'SSE'],
      links: [{ label: 'Code ↗', url: 'https://github.com/yashh-stack/documind-ai-copilot' }],
      verified: true,
    },
    {
      index: '11',
      id: 'document-clustering',
      title: 'Doc Clustering & Topic Modeling',
      typeLabel: 'Lab · Zero-Pickle Unsupervised NLP',
      category: 'ml',
      failureMode: 'Unsupervised topic pipelines rely on unsafe pickle dumps and lack cluster quality gates.',
      architecturalBet: 'LDA + K-Means pipeline serialized with zero-pickle skops/npz artifacts and silhouette scoring.',
      verifiedBenchmark: 'Live Streamlit explorer + pytest validation suite.',
      liveProof: 'Streamlit Cloud + GitHub.',
      stats: ['LDA + K-Means', 'skops / npz', 'Zero-Pickle'],
      tags: ['scikit-learn', 'Skops', 'Streamlit'],
      links: [
        { label: 'Streamlit ↗', url: 'https://document-clustering-topic-modeling-fckmphgfctfun5zxdxuor3.streamlit.app/' },
        { label: 'Code ↗', url: 'https://github.com/yashh-stack/document-clustering-topic-modeling' },
      ],
      verified: true,
    },
  ],
  competitions: [
    {
      id: 'india-runs-2026',
      title: 'India Runs 2026',
      badge: 'SOLO FINALIST · REDROB AI × HACK2SKILL',
      project: 'RedRob Ranker',
      description: 'Solo Finalist in Track 1 Data & AI Challenge — ranked 100,000 JSONL profiles in 71.8s vs. 300s SLA (4.1x speedup) under 1.85 GB RSS on CPU.',
      link: 'https://github.com/yashh-stack/redrob-ranker',
      featured: true,
    },
    {
      id: 'google-fund-my-crazy-2',
      title: 'Google Fund My Crazy 2.0',
      badge: 'TOP 50 · NATIONAL',
      project: 'AeroBaori OS',
      description: 'Top 50 recognition for passive Rajasthani Baori convective canopy + Stull wet-bulb ESP32/SHT31 microclimate control (-16.0°C modeled T_mrt).',
      link: 'https://huggingface.co/spaces/Yashsh101/baori-parasol',
      featured: true,
    },
    {
      id: 'dtu-seva-first-2026',
      title: 'DTU SEVA First Innovation Challenge 2026',
      badge: 'STAGE 2 NATIONAL PROTOTYPE · REG-004-OP',
      project: 'AeroBaori OS',
      description: 'Advanced to Stage 2 National Prototype (Project REG-004-OP) with 11-day capital payback microclimate hardware architecture.',
      link: 'https://gitlab.com/Yashsh101/baori-parasol',
      featured: true,
    },
    {
      id: 'google-startup-buildathon',
      title: 'Google Startup Buildathon',
      badge: 'SELECTED PARTICIPANT · DEEPMIND × CLOUD INDIA',
      project: 'TraceOps AI Engine',
      description: 'Selected participant building TraceOps AI Engine (0.0267 ms Tier-1 loop interception, 4.73 ms p95 Tier-2 centroid drift).',
      link: 'https://github.com/yashh-stack/traceops-ai',
      featured: false,
    },
    {
      id: 'google-cloud-builder-cup-2026',
      title: 'Google Cloud AI Builder Cup 2026',
      badge: 'ACTIVE COMPETITOR · CLOUD RUN',
      project: 'TraceOps SRE Engine',
      description: 'Official submission for TraceOps SRE Engine achieving 8.01 ms p95 CPU hot-path and -74% token burn on Cloud Run.',
      link: 'https://github.com/yashh-stack/traceops-sre-engine',
      featured: false,
    },
    {
      id: 'google-gen-ai-exchange',
      title: 'Google Gen AI Exchange Hackathon',
      badge: 'TOP NATIONAL SUBMISSION',
      project: 'AI Trip Planner',
      description: 'Top National Submission for circuit-broken Gemini orchestration and RAG-grounded itinerary streaming on Cloud Run.',
      link: 'https://github.com/yashh-stack/ai-trip-planner-backend',
      featured: false,
    },
    {
      id: 'unstop-get-unstoppable',
      title: 'Unstop × LinkedIn Get Unstoppable',
      badge: 'ACTIVE RANKED COMPETITOR',
      project: 'Public Engineering Momentum',
      description: 'Ranked competitor recognized nationwide for continuous engineering milestones, verifiable benchmarks, and open-source shipping.',
      link: 'https://www.linkedin.com/in/yash-sharma-ai',
      featured: false,
    },
  ],
};
