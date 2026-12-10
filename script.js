(() => {
  'use strict';

  const root = document.documentElement;
  const announcer = document.getElementById('a11y-announcer');

  const announce = (msg) => {
    if (announcer) {
      announcer.textContent = '';
      window.setTimeout(() => {
        announcer.textContent = msg;
      }, 20);
    }
  };

  /* 1. Theme Toggle (Warm Alabaster Light default / Obsidian Dark) */
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to Warm Alabaster Light theme' : 'Switch to Obsidian Dark theme'
      );
    }
    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Alabaster' : 'Obsidian';
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#0A0C10' : '#FAF9F6');
    }
  };

  const savedTheme = (() => {
    try {
      return localStorage.getItem('ys_theme');
    } catch {
      return null;
    }
  })();

  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('ys_theme', next);
    } catch {
      /* ignore storage errors */
    }
    announce(`Switched to ${next === 'dark' ? 'Obsidian Dark' : 'Warm Alabaster Light'} theme.`);
  });

  /* 2. Pause Animations Accessibility Toggle */
  const motionToggle = document.getElementById('motion-toggle');
  motionToggle?.addEventListener('click', () => {
    const paused = root.getAttribute('data-reduce-motion') === 'true';
    const next = !paused;
    root.setAttribute('data-reduce-motion', String(next));
    motionToggle.setAttribute('aria-pressed', String(next));
    motionToggle.textContent = next ? 'Resume Animations' : 'Pause Animations';
    announce(next ? 'Animations paused.' : 'Animations resumed.');
  });

  /* 3. Mobile Navigation */
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeMenu = () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    mobileNav?.classList.remove('open');
    mobileNav?.setAttribute('aria-hidden', 'true');
  };

  menuToggle?.addEventListener('click', () => {
    const open = mobileNav?.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(Boolean(open)));
    mobileNav?.setAttribute('aria-hidden', String(!open));
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  /* 4. Filterable Systems Matrix + GPU-Composited Underline */
  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const filterIndicator = document.querySelector('.filter-indicator');
  const systemCards = Array.from(document.querySelectorAll('.case-card, .lab-card'));

  const positionIndicator = (activeBtn) => {
    if (!filterIndicator || !activeBtn) return;
    filterIndicator.style.width = `${activeBtn.offsetWidth}px`;
    filterIndicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  };

  const activeFilterBtn = filterButtons.find((b) => b.classList.contains('active')) || filterButtons[0];
  positionIndicator(activeFilterBtn);
  window.addEventListener('resize', () => {
    const current = filterButtons.find((b) => b.classList.contains('active'));
    positionIndicator(current);
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';
      filterButtons.forEach((item) => {
        const isCurrent = item === btn;
        item.classList.toggle('active', isCurrent);
        item.setAttribute('aria-selected', String(isCurrent));
      });
      positionIndicator(btn);

      let visibleCount = 0;
      systemCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const visible = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !visible);
        if (visible) visibleCount += 1;
      });
      announce(`Showing ${visibleCount} systems for ${btn.textContent}.`);
    });
  });

  /* 5. Safe DOM Helper */
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const makeBarRow = (label, ratio, valueText, isBaseline = false) => {
    const row = el('div', 'vault-bar-row');
    row.appendChild(el('span', '', label));
    const track = el('div', 'vault-bar-track');
    const fill = el('div', isBaseline ? 'vault-bar-fill baseline' : 'vault-bar-fill');
    fill.style.transform = `scaleX(${Math.max(0.02, Math.min(1, ratio))})`;
    track.appendChild(fill);
    row.appendChild(track);
    row.appendChild(el('span', '', valueText));
    return row;
  };

  /* 6. Yash's Lab Vault — Tabbed Simulators */
  const vaultTabs = Array.from(document.querySelectorAll('.vault-tab'));
  const vaultPanels = Array.from(document.querySelectorAll('.vault-panel'));

  const activateVaultTab = (tab) => {
    const targetId = tab.getAttribute('aria-controls');
    vaultTabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
    vaultPanels.forEach((p) => {
      if (p.id === targetId) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
  };

  vaultTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateVaultTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextTab = vaultTabs[(idx + dir + vaultTabs.length) % vaultTabs.length];
        activateVaultTab(nextTab);
        nextTab.focus();
      }
    });
  });

  /* Simulator 1: TraceOps 3-Tier Circuit-Breaker */
  const cbOutput = document.getElementById('cb-output');
  const cbButtons = Array.from(document.querySelectorAll('[data-cb-mode]'));
  const cbScenarios = {
    normal: {
      state: 'SHADOW -> PASS',
      trip: false,
      tier1: { label: 'Tier-1 Exact Loop', ms: '0.0267 ms', ratio: 0.02 },
      tier2: { label: 'Tier-2 Centroid Drift', ms: '2.77 ms p50', ratio: 0.08 },
      tier3: { label: 'Tier-3 Async OTLP', ms: '0.00 ms hot', ratio: 0.02 },
      baseline: { label: 'GPU SLM Baseline', ms: '152.0 ms', ratio: 1.0 },
      note: 'Deterministic Pydantic V2 + pgvector centroid check cleared under 15 ms SLO; OTLP telemetry dispatched off-thread.',
    },
    loop: {
      state: 'ENFORCE -> TRIP (LOOP)',
      trip: true,
      tier1: { label: 'Tier-1 Exact Loop', ms: '0.0267 ms', ratio: 0.02 },
      tier2: { label: 'Tier-2 Skipped', ms: '0.00 ms', ratio: 0.02 },
      tier3: { label: 'Tier-3 Audit Span', ms: '0.00 ms hot', ratio: 0.02 },
      baseline: { label: 'GPU SLM Baseline', ms: '152.0 ms', ratio: 1.0 },
      note: 'Cyclic tool-call signature intercepted in 0.0267 ms (97.3% faster than 1 ms target) before GPU guardrail or USD budget burn.',
    },
    drift: {
      state: 'ENFORCE -> TRIP (DRIFT)',
      trip: true,
      tier1: { label: 'Tier-1 Budget Check', ms: '0.0267 ms', ratio: 0.02 },
      tier2: { label: 'Tier-2 pgvector p95', ms: '4.73 ms p95', ratio: 0.14 },
      tier3: { label: 'Tier-3 Async OTLP', ms: '0.00 ms hot', ratio: 0.02 },
      baseline: { label: 'GPU SLM Baseline', ms: '152.0 ms', ratio: 1.0 },
      note: 'Cached pgvector centroid cosine drift tripped at 4.73 ms p95 (32.14x faster than 152 ms GPU SLM; 68.4% under <15 ms SLO).',
    },
  };

  const renderCb = (mode) => {
    if (!cbOutput) return;
    const s = cbScenarios[mode] || cbScenarios.normal;
    const top = el('div', 'vault-status-row');
    top.appendChild(el('span', '', 'TRACEOPS STATE MACHINE'));
    top.appendChild(el('span', s.trip ? 'vault-badge trip' : 'vault-badge', s.state));

    const bars = el('div', 'vault-bars');
    bars.appendChild(makeBarRow(s.tier1.label, s.tier1.ratio, s.tier1.ms));
    bars.appendChild(makeBarRow(s.tier2.label, s.tier2.ratio, s.tier2.ms));
    bars.appendChild(makeBarRow(s.tier3.label, s.tier3.ratio, s.tier3.ms));
    bars.appendChild(makeBarRow(s.baseline.label, s.baseline.ratio, s.baseline.ms, true));

    cbOutput.replaceChildren(top, bars, el('p', 'vault-note', s.note));
  };

  cbButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      cbButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderCb(btn.dataset.cbMode);
    });
  });
  renderCb('normal');

  /* Simulator 2: TraceRAG Citation Boundary Inspector */
  const ragOutput = document.getElementById('rag-output');
  const ragButtons = Array.from(document.querySelectorAll('[data-rag-mode]'));

  const renderRag = (mode) => {
    if (!ragOutput) return;
    const strict = mode !== 'ungated';
    const top = el('div', 'vault-status-row');
    top.appendChild(el('span', '', 'QUERY: "What is Q4 2027 SOC-3 exception SLA?"'));
    top.appendChild(
      el('span', strict ? 'vault-badge' : 'vault-badge trip', strict ? 'DETERMINISTIC no_answer' : 'UNGROUNDED CLAIM')
    );

    const retrieval = el(
      'p',
      'vault-note',
      'BM25 + pgvector HNSW (RRF k=60, ACL=tenant_alpha) top chunk score: 0.21 (< 0.65 threshold). Matching [S1] evidence: NONE.'
    );
    const response = el(
      'p',
      'vault-note',
      strict
        ? 'Output: {"status": "no_answer", "citations": [], "reason": "INSUFFICIENT_EVIDENCE: No ACL-authorized chunk meets [S1] grounding gate."}'
        : 'Output: "Our Q4 2027 SOC-3 exception SLA guarantees 4-hour turnaround." [HALLUCINATION: 0 verified citations]'
    );

    ragOutput.replaceChildren(top, retrieval, response);
  };

  ragButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      ragButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderRag(btn.dataset.ragMode);
    });
  });
  renderRag('strict');

  /* Simulator 3: RedRob 100k Profile Ranker Profiler */
  const rankOutput = document.getElementById('rank-output');
  const rankButtons = Array.from(document.querySelectorAll('[data-rank-stage]'));
  const rankStages = {
    all: {
      badge: '71.8s TOTAL · 1.85 GB RSS',
      bars: [
        ['1. BM25 Sparse (100k)', 0.16, '11.4s'],
        ['2. Dense Embeddings', 0.36, '25.9s'],
        ['3. Cross-Encoder', 0.48, '34.5s'],
        ['SLA Ceiling (300s)', 1.0, '300.0s'],
      ],
      note: '4.1x faster than 300s SLA on CPU within 1.85 GB RSS ceiling (Solo Finalist · India Runs 2026).',
    },
    bm25: {
      badge: 'STAGE 1 · BM25 SPARSE',
      bars: [
        ['Tokenize + Inverted Index', 0.16, '11.4s'],
        ['Peak RSS Footprint', 0.42, '0.78 GB'],
      ],
      note: 'Lexical pre-filter narrows 100,000 JSONL profiles to top-2,000 candidates with deterministic scoring.',
    },
    dense: {
      badge: 'STAGE 2 · DENSE EMBEDDINGS',
      bars: [
        ['Quantized CPU Batching', 0.36, '25.9s'],
        ['Peak RSS Footprint', 0.78, '1.45 GB'],
      ],
      note: 'Batched CPU cosine similarity narrows top-2,000 to top-250 semantic matches under strict memory bounds.',
    },
    ce: {
      badge: 'STAGE 3 · CROSS-ENCODER',
      bars: [
        ['Pairwise Rerank (Top-250)', 0.48, '34.5s'],
        ['Peak RSS Ceiling', 0.99, '1.85 GB'],
      ],
      note: 'Final cross-encoder reranking produces calibrated top-K rankings in 71.8s end-to-end.',
    },
  };

  const renderRank = (stage) => {
    if (!rankOutput) return;
    const s = rankStages[stage] || rankStages.all;
    const top = el('div', 'vault-status-row');
    top.appendChild(el('span', '', 'REDROB 100K CPU PROFILER'));
    top.appendChild(el('span', 'vault-badge', s.badge));

    const bars = el('div', 'vault-bars');
    s.bars.forEach(([label, ratio, val], idx) => {
      bars.appendChild(makeBarRow(label, ratio, val, stage === 'all' && idx === 3));
    });

    rankOutput.replaceChildren(top, bars, el('p', 'vault-note', s.note));
  };

  rankButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      rankButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderRank(btn.dataset.rankStage);
    });
  });
  renderRank('all');

  /* 7. 1-Click Recruiter & Cross-Account Copy Kit */
  const BIO_50_WORDS =
    'Yash Sharma is an AI/ML & Distributed Systems Engineer (Handshake AI Fellow, Founder at TraceOps AI, MCA 7.7 CGPA). Backed by 4 years (48 months) in SLA escalations and RCA ops, he builds <15ms runtime circuit-breakers (0.0267 ms Tier-1, 4.73 ms p95 Tier-2), citation-gated RAG, and CPU ranking engines.';

  const VERIFIED_METRICS_JSON = JSON.stringify(
    {
      name: 'Yash Sharma',
      location: 'India',
      portfolio: 'https://yashsharma01.vercel.app',
      github: 'https://github.com/yashh-stack',
      linkedin: 'https://www.linkedin.com/in/yash-sharma-ai',
      traceops_ai: {
        tier1_loop_intercept_ms: 0.0267,
        tier2_centroid_drift_p95_ms: 4.73,
        tier2_centroid_drift_p50_ms: 2.77,
        tier3_otlp_hot_path_ms: 0,
        vs_gpu_slm_speedup: '32.14x vs 152ms',
        tests_passing: '9/9',
      },
      redrob_ranker: {
        profiles_jsonl: 100000,
        cpu_runtime_s: 71.8,
        sla_s: 300,
        speedup: '4.1x',
        rss_ceiling_gb: 1.85,
      },
      aerobaori_os: {
        modeled_tmrt_delta_c: -16.0,
        capital_payback_days: 11,
        project_id: 'REG-004-OP',
      },
      nlp_7class_engine: {
        macro_f1: 0.938,
        p95_latency_ms: '<15',
        ci_tests_passing: '18/18',
      },
      cx_sla_operations_months: 48,
    },
    null,
    2
  );

  document.querySelectorAll('[data-copy-action]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const action = btn.getAttribute('data-copy-action');
      const payload = action === 'metrics' ? VERIFIED_METRICS_JSON : BIO_50_WORDS;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(payload);
        btn.textContent = 'Copied ✓';
        announce(action === 'metrics' ? 'Copied verified metrics JSON.' : 'Copied 50-word bio.');
      } catch {
        btn.textContent = 'Copy failed';
        announce('Clipboard copy unavailable.');
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 2000);
    });
  });

  document.querySelectorAll('[data-copy-cli]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const cmd = btn.getAttribute('data-copy-cli') || '';
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(cmd);
        btn.textContent = 'Copied ✓';
        announce(`Copied command: ${cmd}`);
      } catch {
        btn.textContent = 'Copy failed';
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 2000);
    });
  });

  /* 8. Scroll-Linked Section Reveals (threshold: 0.12, once: true) */
  const revealSections = document.querySelectorAll('.reveal-section');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealSections.forEach((sec) => sec.classList.add('is-visible'));
  } else {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealSections.forEach((sec) => revealObs.observe(sec));
  }

  /* 9. Active Section Highlighting */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55%' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
