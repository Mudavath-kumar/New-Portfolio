import { ArrowUpRight, ChevronLeft, ChevronRight, Cpu, Github, Layers, Terminal, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface ProjectItem {
  n: string;
  title: string;
  line1: string;
  line2: string;
  subtitle: string;
  kind: string;
  status: string;
  image: string;
  domain: string;
  text: string;
  metrics: string;
  tags: string[];
  demo: string | null;
  github: string;
  accentCardBg: string;
  pieces: {
    left: number;
    top: number;
    width: number;
    height: number;
    type: "image" | "metric" | "stack" | "pipeline";
  }[];
  architecture: {
    summary: string;
    nodes: { label: string; detail: string }[];
    highlights: { metric: string; label: string }[];
  };
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    n: "01",
    title: "TrustRAG",
    line1: "Trust",
    line2: "RAG.",
    subtitle: "Trust-Aware Multi-Agent Consensus Framework",
    kind: "AI / MULTI-AGENT RAG",
    status: "LIVE PRODUCTION",
    image: "/Project/Trustware Rag/homepage.png",
    domain: "trustrag-consensus.vercel.app",
    text: "Five specialized AI agents cross-examine evidence, evaluate consensus confidence, and eliminate hallucinations with traceable provenance — built for high-stakes retrieval where every claim must be accountable.",
    metrics: "5 AI Agents · Consensus Voting · 0.94 Faithfulness Score",
    tags: ["LangChain", "Claude API", "Vector DB", "FastAPI", "React", "Python"],
    demo: "https://major-project-trust-aware-consensus.vercel.app/",
    github: "https://github.com/Mudavath-kumar/MAJOR-PROJECT-Trust-Aware-Consensus-Framework-for-Multi-Agent-RAG",
    accentCardBg: "#1b2838",
    pieces: [
      { left: 6,  top: 19, width: 50, height: 38, type: "image" },
      { left: 58, top: 19, width: 20, height: 18, type: "metric" },
      { left: 58, top: 39, width: 20, height: 20, type: "pipeline" },
      { left: 6,  top: 59, width: 72, height:  7, type: "stack" },
    ],
    architecture: {
      summary:
        "Incoming queries are decomposed and routed to a hybrid vector + keyword retriever. Five specialized verification agents independently score retrieved chunks for factual grounding, logical consistency, and citation provenance before a weighted consensus gate synthesizes the final response.",
      nodes: [
        { label: "Query Router", detail: "Intent & decomposition" },
        { label: "Hybrid Vector DB", detail: "Dense + BM25 retrieval" },
        { label: "5-Agent Council", detail: "Fact, Logic, Bias, Context, Cite" },
        { label: "Consensus Gate", detail: "Weighted confidence voting" },
        { label: "Cited Response", detail: "0.94 Faithfulness output" },
      ],
      highlights: [
        { metric: "0.94", label: "FAITHFULNESS SCORE" },
        { metric: "5", label: "VERIFICATION AGENTS" },
        { metric: "100%", label: "PROVENANCE TRACEABLE" },
      ],
    },
  },
  {
    n: "02",
    title: "RevenueRescue AI",
    line1: "Revenue",
    line2: "Rescue AI.",
    subtitle: "Autonomous Payment Recovery Engine",
    kind: "FINTECH / AI AUTOMATION",
    status: "LIVE PRODUCTION",
    image: "/Project/Resce-Recovery/homepage.png",
    domain: "revenue-rescue-ai.vercel.app",
    text: "A policy-gated automation platform that predicts churn risk, retries failed transactions via smart routing, and recovers revenue with immutable audit logs and deterministic safety guardrails.",
    metrics: "Auditable Risk Engine · Smart Retries · Enterprise UX",
    tags: ["Next.js", "TypeScript", "AI Rules Engine", "Node.js", "TailwindCSS"],
    demo: "https://revenue-rescue-ai-omega.vercel.app/",
    github: "https://github.com/Mudavath-kumar/-RevenueRescue-AI",
    accentCardBg: "#162421",
    pieces: [
      { left: 6,  top: 19, width: 24, height: 38, type: "metric" },
      { left: 32, top: 19, width: 42, height: 38, type: "image" },
      { left: 76, top: 19, width: 18, height: 20, type: "pipeline" },
      { left: 6,  top: 59, width: 72, height:  7, type: "stack" },
    ],
    architecture: {
      summary:
        "Payment failure webhooks enter an AI risk-scoring layer that classifies soft vs. hard declines and predicts customer churn probability. A deterministic policy gate enforces compliance limits before dispatching smart retry schedules and recording immutable audit trails.",
      nodes: [
        { label: "Payment Webhook", detail: "Decline telemetry ingest" },
        { label: "Churn Predictor", detail: "Risk & recovery scoring" },
        { label: "Policy Guardrail", detail: "Compliance & cap rules" },
        { label: "Smart Router", detail: "Optimal retry windowing" },
        { label: "Audit Ledger", detail: "Immutable recovery logs" },
      ],
      highlights: [
        { metric: "POLICY", label: "GATED SAFETY CONTROLS" },
        { metric: "SMART", label: "ADAPTIVE RETRY ROUTING" },
        { metric: "24/7", label: "AUDITABLE TELEMETRY" },
      ],
    },
  },
  {
    n: "03",
    title: "MambaTab",
    line1: "Mamba",
    line2: "Tab.",
    subtitle: "Selective State-Space Model for Tabular Fraud",
    kind: "DEEP LEARNING / RESEARCH",
    status: "RESEARCH BENCHMARK",
    image: "/Project/Mambatab Credit/Screenshot 2026-01-25 130353.png",
    domain: "mambatab-ssm.research",
    text: "Selective state-space fraud detection benchmarked across 284,000 transactions, modeling long-range tabular interactions in linear time and achieving a 0.97 ROC-AUC.",
    metrics: "284K Transactions · 0.97 ROC-AUC · Sub-ms Inference",
    tags: ["PyTorch", "Mamba / SSM", "Python", "Scikit-Learn", "CUDA"],
    demo: null,
    github: "https://github.com/Mudavath-kumar/Mini-Project--3-2",
    accentCardBg: "#241d2e",
    pieces: [
      { left: 6,  top: 19, width: 50, height: 38, type: "image" },
      { left: 58, top: 19, width: 20, height: 18, type: "metric" },
      { left: 58, top: 39, width: 20, height: 20, type: "pipeline" },
      { left: 6,  top: 59, width: 72, height:  7, type: "stack" },
    ],
    architecture: {
      summary:
        "Tabular transaction features are projected through a learned feature tokenizer into structured sequences. Selective State-Space (Mamba) blocks model long-range feature interactions in linear time, outperforming standard baselines on highly imbalanced fraud distributions.",
      nodes: [
        { label: "284K Tx Dataset", detail: "Imbalanced tabular stream" },
        { label: "Feature Tokenizer", detail: "Continuous + categorical embed" },
        { label: "Selective SSM", detail: "Linear-time Mamba blocks" },
        { label: "Calibration Head", detail: "Threshold-tuned scoring" },
        { label: "Fraud Verdict", detail: "0.97 ROC-AUC · Sub-ms" },
      ],
      highlights: [
        { metric: "0.97", label: "ROC-AUC SCORE" },
        { metric: "284K", label: "TRANSACTIONS BENCHMARKED" },
        { metric: "<1ms", label: "INFERENCE LATENCY" },
      ],
    },
  },
  {
    n: "04",
    title: "Recipe Haven",
    line1: "Recipe",
    line2: "Haven.",
    subtitle: "Curated Culinary Discovery Platform",
    kind: "FULL STACK / MERN PLATFORM",
    status: "LIVE PRODUCTION",
    image: "/Project/Recipe-project/18.07.2026_02.24.20_REC.png",
    domain: "recipe-haven.vercel.app",
    text: "A production MERN platform featuring stateless JWT authentication, dynamic recipe composition, cloud media delivery via Cloudinary, and fast faceted full-text search.",
    metrics: "Secure JWT Auth · Cloud Storage · Full-Text Search",
    tags: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    demo: "https://v0-recipe-adding-platform.vercel.app/",
    github: "https://github.com/Mudavath-kumar/recipe-adding-platform-01",
    accentCardBg: "#2b2019",
    pieces: [
      { left: 6,  top: 19, width: 24, height: 38, type: "metric" },
      { left: 32, top: 19, width: 42, height: 38, type: "image" },
      { left: 76, top: 19, width: 18, height: 20, type: "pipeline" },
      { left: 6,  top: 59, width: 72, height:  7, type: "stack" },
    ],
    architecture: {
      summary:
        "A responsive React client communicates with a hardened Express REST API protected by stateless JWT auth. Rich media assets stream directly to Cloudinary CDN while MongoDB compound text indexes power instant faceted recipe discovery.",
      nodes: [
        { label: "React SPA", detail: "Optimistic UI & search" },
        { label: "JWT Auth Gate", detail: "Role & session middleware" },
        { label: "Express API", detail: "Validated REST endpoints" },
        { label: "MongoDB Atlas", detail: "Indexed recipe documents" },
        { label: "Cloudinary CDN", detail: "Optimized media delivery" },
      ],
      highlights: [
        { metric: "JWT", label: "STATELESS AUTHENTICATION" },
        { metric: "CDN", label: "CLOUD MEDIA PIPELINE" },
        { metric: "MERN", label: "FULL-STACK ARCHITECTURE" },
      ],
    },
  },
];

const TOTAL_SLIDES = PROJECTS_DATA.length + 2; // Cover + 4 Projects + End Card
const BAND_CARDS = [...PROJECTS_DATA, ...PROJECTS_DATA];

interface ProjectsShowcaseProps {
  onModalToggle?: (isOpen: boolean) => void;
}

export function ProjectsShowcase({ onModalToggle }: ProjectsShowcaseProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const postRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bandRowRef = useRef<HTMLDivElement>(null);

  const [cur, setCur] = useState(0);
  const [draggingTrack, setDraggingTrack] = useState(false);
  const [bandHovered, setBandHovered] = useState(false);
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(null);

  const curRef = useRef(0);
  const widthRef = useRef(1200);
  const bandHoveredRef = useRef(false);
  const zCounterRef = useRef(10);

  useEffect(() => {
    curRef.current = cur;
  }, [cur]);

  useEffect(() => {
    bandHoveredRef.current = bandHovered;
  }, [bandHovered]);

  useEffect(() => {
    onModalToggle?.(inspectedProject !== null);
  }, [inspectedProject, onModalToggle]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && inspectedProject) {
        setInspectedProject(null);
      } else if (!inspectedProject) {
        if (e.key === "ArrowRight") go(curRef.current + 1);
        if (e.key === "ArrowLeft") go(curRef.current - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectedProject]);

  // Full-width desktop responsive sizing: expands to container width
  useEffect(() => {
    const updateSize = () => {
      const wrap = wrapRef.current;
      const post = postRef.current;
      const track = trackRef.current;
      if (!wrap || !post || !track) return;
      const w = Math.max(280, wrap.clientWidth);
      const isDesktop = window.innerWidth > 900;
      const isTablet = window.innerWidth > 600 && window.innerWidth <= 900;
      const h = isDesktop
        ? Math.max(680, Math.min(window.innerHeight * 0.90, 920))
        : isTablet
        ? Math.max(580, Math.min(window.innerHeight * 0.84, 760))
        : Math.max(540, Math.min(w * 1.42, window.innerHeight * 0.85));
      widthRef.current = w;
      post.style.width = `${w}px`;
      post.style.height = `${h}px`;
      post.style.fontSize = isDesktop
        ? `${Math.min(w / 140, h / 100)}px`
        : isTablet
        ? `${Math.max(4.6, Math.min(w / 115, h / 100))}px`
        : `${Math.max(3.6, Math.min(w / 82, h / 115))}px`;
      track.style.transition = "none";
      track.style.transform = `translate3d(${-curRef.current * w}px, 0, 0)`;
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const go = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    setCur(clamped);
    curRef.current = clamped;
    const track = trackRef.current;
    if (track) {
      track.style.transition = "transform 0.62s cubic-bezier(0.22, 0.8, 0.2, 1)";
      track.style.transform = `translate3d(${-clamped * widthRef.current}px, 0, 0)`;
    }
  }, []);

  // Cover Band infinite rAF motion (slows to 0.22x on hover, pauses when offscreen)
  useEffect(() => {
    const row = bandRowRef.current;
    const post = postRef.current;
    if (!row || !post) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let last = performance.now();
    let off = 0;
    let spd = 1;
    let visible = true;

    const tick = (now: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const targetSpd = bandHoveredRef.current ? 0.22 : 1;
      spd += (targetSpd - spd) * Math.min(1, dt * 3);

      const baseScale = parseFloat(post.style.fontSize || "6");
      const unit = (48 + 1.2) * baseScale;
      const loop = unit * PROJECTS_DATA.length;
      if (loop > 0) {
        off = (off + (unit / 2.2) * spd * dt) % loop;
        row.style.transform = `translate3d(${-off}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(post);

    raf = requestAnimationFrame(tick);
    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Carousel Swipe / Drag with rubber-band resistance
  useEffect(() => {
    const post = postRef.current;
    const track = trackRef.current;
    if (!post || !track) return;

    let active = false;
    let locked: "h" | "v" | null = null;
    let startX = 0;
    let startY = 0;
    let startT = 0;
    let dx = 0;

    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("#ht-prev, #ht-next, #ht-dots, .ht-piece, a, button")
      ) {
        return;
      }
      active = true;
      locked = null;
      startX = e.clientX;
      startY = e.clientY;
      startT = performance.now();
      dx = 0;
      setDraggingTrack(true);
      track.style.transition = "none";
      post.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!active) return;
      const mx = e.clientX - startX;
      const my = e.clientY - startY;
      if (!locked && (Math.abs(mx) > 6 || Math.abs(my) > 6)) {
        locked = Math.abs(mx) >= Math.abs(my) ? "h" : "v";
      }
      if (locked !== "h") return;

      const atStart = curRef.current === 0 && mx > 0;
      const atEnd = curRef.current === TOTAL_SLIDES - 1 && mx < 0;
      dx = atStart || atEnd ? mx * 0.28 : mx;
      track.style.transform = `translate3d(${-curRef.current * widthRef.current + dx}px, 0, 0)`;
    };

    const onUp = (e: PointerEvent) => {
      if (!active) return;
      active = false;
      setDraggingTrack(false);
      if (post.hasPointerCapture(e.pointerId)) {
        post.releasePointerCapture(e.pointerId);
      }
      const elapsed = Math.max(1, performance.now() - startT);
      const velocity = Math.abs(dx) / elapsed;
      if (locked === "h" && (Math.abs(dx) > widthRef.current * 0.14 || velocity > 0.45)) {
        go(dx < 0 ? curRef.current + 1 : curRef.current - 1);
      } else {
        go(curRef.current);
      }
    };

    post.addEventListener("pointerdown", onDown);
    post.addEventListener("pointermove", onMove);
    post.addEventListener("pointerup", onUp);
    post.addEventListener("pointercancel", onUp);

    return () => {
      post.removeEventListener("pointerdown", onDown);
      post.removeEventListener("pointermove", onMove);
      post.removeEventListener("pointerup", onUp);
      post.removeEventListener("pointercancel", onUp);
    };
  }, [go]);

  // Moodboard Piece Drag + Click-to-Open Handler
  const handlePiecePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    openUrl?: string
  ) => {
    e.stopPropagation();
    const piece = e.currentTarget;
    const slide = piece.closest(".ht-slide") as HTMLElement | null;
    if (!slide) return;

    zCounterRef.current += 1;
    piece.style.zIndex = String(zCounterRef.current);
    piece.classList.add("lift");
    piece.setPointerCapture(e.pointerId);

    const startX = e.clientX;
    const startY = e.clientY;
    const initLeft = parseFloat(piece.style.left || "0");
    const initTop = parseFloat(piece.style.top || "0");
    const slideW = slide.clientWidth || widthRef.current;
    const slideH = slide.clientHeight || widthRef.current;
    const isImagePiece = piece.classList.contains("ht-piece-image");
    let maxDist = 0;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      maxDist = Math.max(maxDist, Math.hypot(dx, dy));
      const nextLeft = Math.max(-5, Math.min(80, initLeft + (dx / slideW) * 100));
      const nextTop = Math.max(10, Math.min(60, initTop + (dy / slideH) * 100));
      const rot = Math.max(-6, Math.min(6, dx / 40));
      const liftScale = isImagePiece ? 1.16 : 1.06;
      piece.style.left = `${nextLeft}%`;
      piece.style.top = `${nextTop}%`;
      piece.style.transform = `scale(${liftScale}) rotate(${rot.toFixed(2)}deg)`;
    };

    const onUp = (ev: PointerEvent) => {
      piece.classList.remove("lift");
      piece.style.transform = "";
      if (piece.hasPointerCapture(ev.pointerId)) {
        piece.releasePointerCapture(ev.pointerId);
      }
      piece.removeEventListener("pointermove", onMove);
      piece.removeEventListener("pointerup", onUp);
      piece.removeEventListener("pointercancel", onUp);

      // Clean click (< 6px drag) redirects to project view
      if (maxDist < 6 && openUrl) {
        window.open(openUrl, "_blank", "noopener,noreferrer");
      }
    };

    piece.addEventListener("pointermove", onMove);
    piece.addEventListener("pointerup", onUp);
    piece.addEventListener("pointercancel", onUp);
  };

  const isLightSlide = cur >= 1 && cur <= PROJECTS_DATA.length;

  return (
    <div className="ht-section-root">
      {/* Quick Slide Jump Bar */}
      <div className="ht-jump-bar" role="tablist" aria-label="Jump to project slide">
        <button
          type="button"
          role="tab"
          aria-selected={cur === 0}
          className={`ht-jump-pill ${cur === 0 ? "is-active" : ""}`}
          onClick={() => go(0)}
        >
          COVER
        </button>
        {PROJECTS_DATA.map((p, idx) => (
          <button
            key={p.title}
            type="button"
            role="tab"
            aria-selected={cur === idx + 1}
            className={`ht-jump-pill ${cur === idx + 1 ? "is-active" : ""}`}
            onClick={() => go(idx + 1)}
          >
            <span>{p.n}</span>
            <span>{p.title.toUpperCase()}</span>
          </button>
        ))}
        <button
          type="button"
          role="tab"
          aria-selected={cur === TOTAL_SLIDES - 1}
          className={`ht-jump-pill ${cur === TOTAL_SLIDES - 1 ? "is-active" : ""}`}
          onClick={() => go(TOTAL_SLIDES - 1)}
        >
          COLLAB
        </button>
      </div>

      {/* Square Swipeable Carousel Stage */}
      <div ref={wrapRef} className="ht-stage-wrap">
        <div
          ref={postRef}
          id="ht-post"
          className={`ht-post ${isLightSlide ? "light" : ""} ${draggingTrack ? "grabbing" : ""}`}
        >
          <div ref={trackRef} id="ht-track" className="ht-track">
            {/* SLIDE 0: COVER */}
            <section className={`ht-slide ht-cover ${cur === 0 ? "on" : ""}`} aria-label="Projects Cover">
              <div className="ht-cover-grid" aria-hidden="true" />
              <span className="ht-kick">2026&apos;S FEATURED</span>
              <div className="ht-design">Projects</div>
              <div className="ht-script">Showcase</div>
              <div className="ht-arent">
                Built to<br />earn trust
              </div>

              {/* Infinite Scrolling Band (slows on hover) */}
              <div
                className="ht-band"
                onMouseEnter={() => setBandHovered(true)}
                onMouseLeave={() => setBandHovered(false)}
              >
                <div ref={bandRowRef} className="ht-row">
                  {BAND_CARDS.map((item, idx) => (
                    <div
                      key={`${item.title}-${idx}`}
                      className="ht-band-card"
                      onClick={() => go((idx % PROJECTS_DATA.length) + 1)}
                      title={`Jump to ${item.title}`}
                    >
                      <img src={item.image} alt={item.title} loading="lazy" />
                      <span className="ht-band-label">{item.n} · {item.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ht-found">
                Systems<br />designed<br />to ship.
              </div>
              <div className="ht-nts">
                Drag cards<br />or swipe<br />to explore
              </div>
              <svg className="ht-arrow-svg" viewBox="0 0 100 40" fill="none" aria-hidden="true">
                <path d="M0 20H96M78 4l18 16-18 16" stroke="#fff" strokeWidth="1.6" />
              </svg>
            </section>

            {/* SLIDES 1-4: THE 4 PROJECTS WITH DRAGGABLE COLLAGE */}
            {PROJECTS_DATA.map((project, idx) => {
              const isActive = cur === idx + 1;
              return (
                <section
                  key={project.title}
                  className={`ht-slide ht-trend ${isActive ? "on" : ""}`}
                  aria-label={`${project.n} ${project.title}`}
                >
                  <p className="ht-copy">{project.text}</p>

                  {/* 4 Draggable Moodboard Collage Pieces */}
                  {project.pieces.map((piece, k) => (
                    <div
                      key={`${project.title}-piece-${k}`}
                      className={`ht-piece ht-piece-${piece.type}`}
                      style={{
                        left: `${piece.left}%`,
                        top: `${piece.top}%`,
                        width: `${piece.width}%`,
                        height: `${piece.height}%`,
                        transitionDelay: `${0.12 + k * 0.09}s`,
                      }}
                      onPointerDown={(e) =>
                        handlePiecePointerDown(
                          e,
                          piece.type === "image" ? project.demo || project.github : undefined
                        )
                      }
                      title={
                        piece.type === "image"
                          ? `Click to open ${project.title} or drag to move`
                          : "Drag to rearrange moodboard"
                      }
                    >
                      {piece.type === "image" && (
                        <div className="ht-piece-img-wrap">
                          <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
                          <span className="ht-piece-badge">{project.domain}</span>
                          <span className="ht-piece-open-pill">OPEN PROJECT ↗</span>
                        </div>
                      )}
                      {piece.type === "metric" && (
                        <div className="ht-piece-card" style={{ background: project.accentCardBg }}>
                          <span className="ht-pc-kicker">{project.status}</span>
                          <strong>{project.architecture.highlights[0]?.metric}</strong>
                          <small>{project.architecture.highlights[0]?.label}</small>
                        </div>
                      )}
                      {piece.type === "pipeline" && (
                        <div className="ht-piece-card ht-piece-light">
                          <span className="ht-pc-kicker">PIPELINE FLOW</span>
                          <ul>
                            {project.architecture.nodes.slice(0, 3).map((n, ni) => (
                              <li key={n.label}>
                                <em>0{ni + 1}</em> {n.label}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {piece.type === "stack" && (
                        <div className="ht-piece-card ht-piece-stack">
                          <span className="ht-pc-kicker">STACK</span>
                          <div className="ht-pc-tags">
                            {project.tags.slice(0, 4).map((t) => (
                              <span key={t}>{t}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  <span className="ht-num">{project.n}</span>
                  <h2 className="ht-head">
                    <span>
                      <i>{project.line1}</i>
                    </span>
                    <span>
                      <i>{project.line2}</i>
                    </span>
                  </h2>

                  {/* Project Action Bar */}
                  <div className="ht-actions">
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="ht-act-primary">
                        <span>LIVE DEMO</span>
                        <ArrowUpRight style={{ width: "1.3em", height: "1.3em" }} />
                      </a>
                    )}
                    <a href={project.github} target="_blank" rel="noreferrer" className="ht-act-secondary">
                      <Github style={{ width: "1.2em", height: "1.2em" }} />
                      <span>CODE</span>
                    </a>
                    <button
                      type="button"
                      className="ht-act-secondary"
                      onClick={() => setInspectedProject(project)}
                    >
                      <Layers style={{ width: "1.2em", height: "1.2em" }} />
                      <span>BLUEPRINT</span>
                    </button>
                  </div>
                </section>
              );
            })}

            {/* SLIDE 5: END CARD */}
            <section className={`ht-slide ht-end ${cur === TOTAL_SLIDES - 1 ? "on" : ""}`} aria-label="Collaborate">
              <div className="ht-end-vline" aria-hidden="true" />
              <div className="ht-end-hline" aria-hidden="true" />

              <h2>
                Which system<br />belongs in<br />your stack?
              </h2>
              <p>
                Shipping a prototype is easy. Engineering it to be accountable, fast, and trusted in production is the real craft.
              </p>

              <a href="#contact" className="ht-cta">
                Let&apos;s talk
                <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    pathLength={1}
                    d="M150 14C112 2 34 6 12 30c-18 20 22 38 82 38 62 0 104-12 102-32C194 16 140 8 96 10 58 12 28 20 22 28"
                  />
                </svg>
              </a>

              <span className="ht-brand">MK.</span>
            </section>
          </div>

          {/* Round Arrow Controls */}
          <button
            id="ht-prev"
            type="button"
            className="ht-nav-btn ht-prev"
            disabled={cur === 0}
            onClick={() => go(cur - 1)}
            aria-label="Previous slide"
          >
            <ChevronLeft />
          </button>
          <button
            id="ht-next"
            type="button"
            className="ht-nav-btn ht-next"
            disabled={cur === TOTAL_SLIDES - 1}
            onClick={() => go(cur + 1)}
            aria-label="Next slide"
          >
            <ChevronRight />
          </button>

          {/* Dots */}
          <div id="ht-dots" className="ht-dots" role="tablist" aria-label="Carousel pagination">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={cur === idx}
                className={`ht-dot ${cur === idx ? "active" : ""}`}
                onClick={() => go(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* System Blueprint Modal */}
      {inspectedProject && (
        <div
          className="arch-modal-backdrop"
          onClick={() => setInspectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${inspectedProject.title} architecture blueprint`}
        >
          <div className="arch-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="arch-modal-header">
              <div className="arch-modal-title-group">
                <span className="arch-modal-kicker">
                  <Terminal style={{ width: 13, height: 13 }} />
                  PROJECT {inspectedProject.n} · {inspectedProject.kind}
                </span>
                <h3>{inspectedProject.title} — System Blueprint</h3>
              </div>
              <button
                type="button"
                className="cert-modal-close"
                onClick={() => setInspectedProject(null)}
                aria-label="Close architecture inspector"
              >
                <X style={{ width: 18, height: 18 }} />
              </button>
            </div>

            <div className="arch-modal-body">
              <div className="arch-highlights-grid">
                {inspectedProject.architecture.highlights.map((h) => (
                  <div key={h.label} className="arch-highlight-card">
                    <strong>{h.metric}</strong>
                    <span>{h.label}</span>
                  </div>
                ))}
              </div>

              <div className="arch-diagram-box">
                <span className="arch-section-label">EXECUTION & DATA FLOW PIPELINE</span>
                <div className="arch-flow-track">
                  {inspectedProject.architecture.nodes.map((node, i) => (
                    <div key={node.label} className="arch-flow-step">
                      <div className="arch-node-card">
                        <span className="arch-node-idx">0{i + 1}</span>
                        <strong>{node.label}</strong>
                        <small>{node.detail}</small>
                      </div>
                      {i < inspectedProject.architecture.nodes.length - 1 && (
                        <div className="arch-connector" aria-hidden="true">
                          <span className="arch-pulse-dot" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="arch-summary-box">
                <span className="arch-section-label">ENGINEERING OVERVIEW</span>
                <p>{inspectedProject.architecture.summary}</p>
              </div>

              <div className="arch-stack-row">
                {inspectedProject.tags.map((t) => (
                  <span key={t} className="tech-badge">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="arch-modal-footer">
              <span className="cert-modal-tip">Press ESC to close blueprint</span>
              <div className="project-button-row">
                {inspectedProject.demo && (
                  <a href={inspectedProject.demo} target="_blank" rel="noreferrer" className="btn-primary-action">
                    <span>OPEN LIVE DEMO</span>
                    <ArrowUpRight style={{ width: 14, height: 14 }} />
                  </a>
                )}
                <a href={inspectedProject.github} target="_blank" rel="noreferrer" className="btn-secondary-action">
                  <Github style={{ width: 14, height: 14 }} />
                  <span>VIEW SOURCE</span>
                </a>
                <button type="button" className="btn-ghost-action" onClick={() => setInspectedProject(null)}>
                  <Cpu style={{ width: 14, height: 14 }} />
                  <span>BACK TO CAROUSEL</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
