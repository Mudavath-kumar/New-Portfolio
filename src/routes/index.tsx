import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Download, ExternalLink, Moon, Send, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SmoothCursor } from "@/registry/magicui/smooth-cursor";
import { WebGLHeroField } from "@/components/WebGLHeroField";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

// Certificate images — all 20 verified from public/certificates/
const certServiceNow = "/certificates/servicenow.png";
const certServiceNowIntern = "/certificates/servicenowintern.png";
const certClaude = "/certificates/claude-101.png";
const certMcKinsey = "/certificates/mckinsey-forward.png";
const certIntelliCon = "/certificates/microsofthyd.png";
const certMicrosoftAi = "/certificates/microsoft-hyd.png";
const certEdunetMern = "/certificates/edunetfoundation.jpg";
const certPega = "/certificates/pega.png";
const certNxtWave = "/certificates/nxtwavebuildaton.jpeg";
const certMasterUnion = "/certificates/masterunion.jpeg";
const certOpenSourceConnect = "/certificates/opensource.png";
const certOscg = "/certificates/oscg.png";
const certSmartInterviews = "/certificates/SmartInterview.webp";
const certSansad = "/certificates/sansad-iit.png";
const certApertre = "/certificates/apertre.png";
const certHackTheRank = "/certificates/hacktherank.png";
const certWindsurf = "/certificates/vibe-coding-windsurf.png";
const certSimplilearn = "/certificates/vibe-coding-simplilearn.png";
const certCambridge = "/certificates/cambridge-linguaskill.png";
const certAppliedMarketing = "/certificates/applied-marketing-in-higher-education-and-upskilling-certificate.png";

interface ExperienceItem {
  year: string;
  role: string;
  org: string;
  location?: string;
  text: string;
  highlights?: string[];
  skills?: string[];
  meta?: string;
}

const experience: ExperienceItem[] = [
  {
    year: "JUN 2026 — PRESENT",
    role: "SDE Intern",
    org: "Spotnxt",
    location: "Hyderabad, India",
    text: "Building frontend visualizations, Go Fiber services and Obsidian tool plugins in Hyderabad.",
  },
  {
    year: "APR 2026",
    role: "Virtual Internship Program",
    org: "ServiceNow University · AICTE & SmartBridge",
    location: "Issued April 14, 2026 · Certificate ID: SNU2014684",
    text: "Completed ServiceNow University Virtual Internship Program in collaboration with AICTE (Ministry of Education) and SmartBridge.",
    highlights: [
      "Welcome to ServiceNow & Micro Certification",
      "Introduction to Agentic AI & ServiceNow Administration Fundamentals",
      "Introduction to Flows & Automated Test Framework (ATF) Essentials",
      "Get Started with Reports & Certified System Administrator (CSA) Exam Preparation",
    ],
    meta: "Signatories: Jayney Howson (SVP, ServiceNow) · Dr. Chandrasekhar Budda (CCO, AICTE) · Amarendar Katkam (CEO, SmartBridge)",
  },
  {
    year: "MAR 2025 — PRESENT",
    role: "Full-stack Developer Intern",
    org: "AICTE · Edunet Foundation",
    location: "Hyderabad, India",
    text: "Developing a recipe sharing platform at Edunet Foundation, collaborating with team members to enhance user experience.",
    highlights: [
      "Developed a recipe sharing platform at Edunet Foundation, collaborating with team members to enhance user experience",
      "Implemented innovative features to improve platform functionality and user engagement",
      "Successfully launched the project, contributing to the growth of the foundation's online presence",
    ],
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
  },
];

const stats = [
  { numericValue: 150, suffix: "+", label: "DSA PROBLEMS SOLVED" },
  { numericValue: 20, suffix: "+", label: "CERTIFICATIONS" },
  { numericValue: 4, suffix: "", label: "FEATURED PROJECTS" },
  { numericValue: 5, suffix: "", label: "AI AGENTS · TRUSTRAG" },
];

const capabilities = [
  { n: "01", title: "AI Engineering", text: "RAG pipelines, agent systems and practical LLM products grounded in evidence.", tags: ["LANGCHAIN", "CLAUDE API", "VECTOR DBS"] },
  { n: "02", title: "Full-Stack Products", text: "Responsive products with secure authentication, clean APIs and considered interfaces.", tags: ["REACT", "NODE.JS", "MONGODB"] },
  { n: "03", title: "Applied ML", text: "Models for fraud, risk and prediction, shaped for real product constraints.", tags: ["PYTHON", "PYTORCH", "MACHINE LEARNING"] },
  { n: "04", title: "Backend Systems", text: "Reliable services, integrations and data flows built with straightforward contracts.", tags: ["GO FIBER", "DJANGO", "REST API"] },
  { n: "05", title: "Creative Frontend", text: "Expressive visualizations and motion systems that remain fast and useful.", tags: ["GSAP", "FRAMER MOTION", "TYPESCRIPT"] },
];

const process = [
  { n: "I", title: "Understand", text: "Frame the real problem, the users and what success can be measured by." },
  { n: "II", title: "Architect", text: "Choose the simplest system that is safe, observable and ready to scale." },
  { n: "III", title: "Build", text: "Ship in small, tested increments with honest feedback loops." },
  { n: "IV", title: "Refine", text: "Measure, polish and harden until it earns the user's trust." },
];

const stack = [
  { group: "LANGUAGES", items: ["Java", "C", "JavaScript", "TypeScript", "Python"] },
  { group: "FRAMEWORKS", items: ["React", "Vite", "Node.js", "Django", "GSAP"] },
  { group: "AI ENGINEERING", items: ["RAG Pipelines", "LangChain", "Claude API", "Groq API", "Agent Design"] },
  { group: "DATA", items: ["MongoDB", "MySQL", "Neon", "Firebase", "Vector DBs"] },
  { group: "PLATFORMS", items: ["GitHub", "Postman", "Vercel", "Netlify", "AWS"] },
];

const education = [
  { period: "2024 — 2027", degree: "B.Tech · Computer Science & Engineering", school: "Vardhaman College of Engineering · JNTUH", focus: "DSA · OS · DBMS · Machine Learning · Cloud · Software Engineering" },
  { period: "2021 — 2024", degree: "Diploma · Computer Science & Engineering", school: "Mahaveer Institute of Science & Technology", focus: "Programming · Web Technologies · Database Systems" },
];

const certifications = [
  { title: "Certified System Administrator (CSA)", issuer: "ServiceNow", year: "2026", image: certServiceNow },
  { title: "ServiceNow Virtual Internship Program", issuer: "ServiceNow & SmartBridge (AICTE)", year: "2026", image: certServiceNowIntern },
  { title: "Claude 101", issuer: "Anthropic", year: "2026", image: certClaude },
  { title: "McKinsey Forward Program", issuer: "McKinsey & Company", year: "2026", image: certMcKinsey },
  { title: "IntelliCON 2025 Participant", issuer: "Global AI Hyderabad · Microsoft & Grafana", year: "2025", image: certIntelliCon },
  { title: "Microsoft AI Workshop", issuer: "Microsoft AI Innovators Hub", year: "2025", image: certMicrosoftAi },
  { title: "Building Modern Web Apps with MERN Stack", issuer: "EY Global Delivery & AICTE (Edunet)", year: "2025", image: certEdunetMern },
  { title: "Pegasystems National Internship Program", issuer: "Pegasystems & SmartBridge (AICTE)", year: "2026", image: certPega },
  { title: "OpenAI Academy x NxtWave Regional Buildathon", issuer: "NxtWave & OpenAI Academy", year: "2025", image: certNxtWave },
  { title: "React Hyderabad BUILDATHON", issuer: "React Hyderabad & Masters' Union", year: "2026", image: certMasterUnion },
  { title: "AI-Driven Systems for Open Source Collaboration", issuer: "Open Source Connect Global", year: "2026", image: certOpenSourceConnect },
  { title: "Open Source Connect Global Contributor", issuer: "OSCG · Zulip & NexFellow", year: "2026", image: certOscg },
  { title: "Smart Interviews Trainee · DSA & Problem Solving", issuer: "Smart Interviews", year: "2026", image: certSmartInterviews },
  { title: "SANSAD — National Youth Parliament", issuer: "SANSAD", year: "2026", image: certSansad },
  { title: "Apertre 3.0 Open Source Contribution", issuer: "Resourcio Community", year: "2026", image: certApertre },
  { title: "HackTheRank Online Quiz", issuer: "HackTheRank", year: "2026", image: certHackTheRank },
  { title: "Vibe Coding in Windsurf", issuer: "Windsurf / Codeium", year: "2026", image: certWindsurf },
  { title: "Vibe Coding Course", issuer: "Simplilearn SkillUp", year: "2026", image: certSimplilearn },
  { title: "Linguaskill Business · CEFR B1", issuer: "Cambridge English Assessment", year: "2025", image: certCambridge },
  { title: "Applied Marketing in Higher Education and Upskilling", issuer: "Jaro Education", year: "2026", image: certAppliedMarketing },
];

const profiles = [
  ["LEETCODE", "https://leetcode.com/u/Mudavath_kumar_1"], ["GITHUB", "https://github.com/Mudavath-kumar"],
  ["LINKEDIN", "https://linkedin.com/in/mudavath-kumar-mudavath-kumar"], ["CODEFORCES", "https://codeforces.com/profile/mudavathkumar"],
  ["CODECHEF", "https://www.codechef.com/users/mudavath_kumar"], ["HACKERRANK", "https://www.hackerrank.com/profile/mudavathkumar"],
  ["GEEKSFORGEEKS", "https://www.geeksforgeeks.org/profile/mudavath_kumar"], ["INTERVIEWBIT", "https://www.interviewbit.com/profile/el-dorado_437/"],
];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Mudavath Kumar — Full Stack & AI Engineer" },
    { name: "description", content: "Portfolio of Mudavath Kumar, a full-stack developer and AI engineer in Hyderabad." },
    { property: "og:title", content: "Mudavath Kumar — Full Stack & AI Engineer" },
    { property: "og:description", content: "Building reliable AI systems and thoughtful digital products." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Portfolio,
});

/* Animated number component that counts up on scroll */
function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numberRef.current;
    const container = containerRef.current;
    if (!el || !container) return;
    const isReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) {
      el.textContent = `${value}${suffix}`;
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const state = { val: 0 };
    const st = ScrollTrigger.create({
      trigger: container,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.to(state, {
          val: value,
          duration: 1.8,
          ease: "power2.out",
          onUpdate: () => {
            if (el) el.textContent = `${Math.round(state.val)}${suffix}`;
          },
        });
      },
    });

    return () => {
      st.kill();
    };
  }, [value, suffix]);

  return (
    <div ref={containerRef} className="reveal">
      <strong ref={numberRef}>0{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const certificatePreview = useRef<HTMLDivElement>(null);
  const certificateTarget = useRef({ x: -800, y: -800 });
  const [dark, setDark] = useState(true);
  const [activeCertificate, setActiveCertificate] = useState<number | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("top");
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preloaderPct, setPreloaderPct] = useState(0);

  // Contact form state (Formspree endpoint: https://formspree.io/f/mdekvbwo)
  const [formCategory, setFormCategory] = useState("Full-time Role");
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formErrorMsg, setFormErrorMsg] = useState("");

  // Preloader typographic percentage counter & editorial curtain reveal
  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      setPreloaderPct(Math.round(eased * 100));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        timer = setTimeout(() => setPreloaderDone(true), 220);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Lenis Pure Inertia Smooth Scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.3,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const dest = document.querySelector(hash);
      if (dest) {
        e.preventDefault();
        lenis.scrollTo(dest as HTMLElement, { offset: -20 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll when any modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (lightboxIndex !== null || projectModalOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [lightboxIndex, projectModalOpen]);

  // Theme setup
  useEffect(() => {
    const saved = localStorage.getItem("mk-theme");
    const value = saved ? saved === "dark" : false;
    setDark(value);
    document.documentElement.classList.toggle("dark", value);
  }, []);

  // Keyboard navigation for certificate lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev !== null ? (prev + 1) % certifications.length : null));
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev !== null ? (prev - 1 + certifications.length) % certifications.length : null));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  // Scrollspy, floating navbar state & Back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      setShowBackToTop(window.scrollY > 600);
      const sections = ["top", "about", "work", "capabilities", "experience", "certifications", "contact"];
      const scrollPos = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveNav(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GSAP Animations
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!root.current) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (reduce) return;

      // Hero entrance
      gsap.from("[data-enter]", { y: 22, opacity: 0, duration: .6, stagger: .1, ease: "power3.out" });
      gsap.from(".hero-name span", { yPercent: 115, duration: 1.3, stagger: .1, ease: "expo.out", delay: .15 });
      gsap.from(".hero-kicker", { opacity: 0, x: -20, duration: .9, ease: "power3.out", delay: .5 });

      // Hero parallax
      gsap.to(".hero-name", { yPercent: -28, opacity: 0, ease: "none", scrollTrigger: { trigger: ".video-hero", start: "top top", end: "bottom top", scrub: 1.2 } });
      gsap.to(".hero-caption", { y: -80, opacity: 0, ease: "none", scrollTrigger: { trigger: ".video-hero", start: "top top", end: "60% top", scrub: 1 } });
      gsap.to(".hero-kicker", { y: -60, opacity: 0, ease: "none", scrollTrigger: { trigger: ".video-hero", start: "top top", end: "60% top", scrub: 1 } });

      // Section reveals
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: .9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" } });
      });

      // Scroll-linked reading & kinetic font-tracking animations
      gsap.utils.toArray<HTMLElement>(".archive-about h2, .archive-intro h2, .cap-head h2, .profiles-head h2").forEach((heading) => {
        gsap.fromTo(heading,
          { y: 36, opacity: 0, letterSpacing: "0.04em" },
          { y: 0, opacity: 1, letterSpacing: "-0.02em", duration: 1.05, ease: "expo.out",
            scrollTrigger: { trigger: heading, start: "top 86%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray<HTMLElement>(".archive-about p, .archive-intro p, .education-row p, .process-step p").forEach((para) => {
        gsap.fromTo(para,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, ease: "power2.out",
            scrollTrigger: { trigger: para, start: "top 90%", toggleActions: "play none none none" } }
        );
      });

      // Manifesto word-by-word
      gsap.fromTo(".mword", { opacity: .08, y: 8 }, { opacity: 1, y: 0, stagger: .04, ease: "none",
        scrollTrigger: { trigger: ".manifesto", start: "top 72%", end: "bottom 40%", scrub: true } });

      // Exp rows subtle entrance (immediateRender: false so they never get stuck blank)
      gsap.utils.toArray<HTMLElement>(".exp-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 20, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            immediateRender: false,
            delay: Math.min(i * 0.05, 0.2),
            scrollTrigger: { trigger: row, start: "top 95%", once: true },
          }
        );
      });

      // Cert rows subtle entrance
      gsap.utils.toArray<HTMLElement>(".cert-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { x: 18, opacity: 0.25 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            immediateRender: false,
            delay: Math.min(i * 0.025, 0.2),
            scrollTrigger: { trigger: row, start: "top 96%", once: true },
          }
        );
      });

      // Outro contact reveal
      gsap.fromTo(".view-overlay", { opacity: 0 }, { opacity: 1, ease: "none",
        scrollTrigger: { trigger: ".archive-outro", start: "top 80%", end: "top 20%", scrub: true } });
      gsap.from(".contact-headline", { yPercent: 30, opacity: 0, duration: 1.4, ease: "expo.out",
        scrollTrigger: { trigger: ".archive-outro", start: "top 75%", toggleActions: "play none none none" } });

      // Scroll progress bar
      gsap.to(".scroll-progress", { scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: .3 } });

      // Horizontal capabilities scroll
      if (innerWidth > 800) {
        const track = document.querySelector<HTMLElement>(".cap-track");
        if (track) gsap.to(track, { x: () => -(track.scrollWidth - innerWidth + 64), ease: "none",
          scrollTrigger: { trigger: ".cap-pin", start: "top top", end: () => `+=${track.scrollWidth}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
      }
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    const refreshTimer = setTimeout(refresh, 350);
    document.fonts.ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      clearTimeout(refreshTimer);
      context.revert();
      window.removeEventListener("load", refresh);
    };
  }, []);

  const toggleTheme = () => {
    const value = !dark;
    setDark(value);
    document.documentElement.classList.toggle("dark", value);
    localStorage.setItem("mk-theme", value ? "dark" : "light");
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText("kc893825@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const moveCertificatePreview = (event: React.PointerEvent) => {
    if (event.pointerType === "touch") return;
    const width = certificatePreview.current?.offsetWidth || 280;
    const height = certificatePreview.current?.offsetHeight || 420;
    const gap = 28;
    const x = event.clientX + gap + width <= window.innerWidth - 12
      ? event.clientX + gap
      : event.clientX - width - gap;
    const y = Math.max(12, Math.min(event.clientY - height / 2, window.innerHeight - height - 12));
    certificateTarget.current = { x, y };
  };

  /* Preview card trails the pointer only while a certificate row is active */
  useEffect(() => {
    const preview = certificatePreview.current;
    if (!preview || activeCertificate === null || lightboxIndex !== null) return;
    let raf = 0;
    const pos = { x: certificateTarget.current.x, y: certificateTarget.current.y };
    const animate = () => {
      pos.x += (certificateTarget.current.x - pos.x) * 0.18;
      pos.y += (certificateTarget.current.y - pos.y) * 0.18;
      preview.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [activeCertificate, lightboxIndex]);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setFormErrorMsg("");

    try {
      const response = await fetch("https://formspree.io/f/mdekvbwo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          category: formCategory,
          name: formName,
          email: formEmail,
          message: formMessage,
          _subject: `[${formCategory}] Portfolio Inquiry from ${formName || formEmail}`,
        }),
      });

      if (response.ok) {
        setFormStatus("success");
      } else {
        const data = await response.json().catch(() => null);
        setFormStatus("error");
        setFormErrorMsg(data?.errors?.[0]?.message || "Could not deliver message via Formspree. Please try direct email.");
      }
    } catch {
      setFormStatus("error");
      setFormErrorMsg("Network error. Please use direct email or try again.");
    }
  };

  const currentCert = lightboxIndex !== null ? certifications[lightboxIndex] : null;

  return (
    <div ref={root} className="archive-shell">
      {/* 100x Editorial Typographical Motion & 5-Column Curtain Preloader */}
      <div className={`portfolio-preloader ${preloaderDone ? "preloader-hidden" : ""}`} aria-hidden="true">
        <div className="preloader-columns">
          <div className="preloader-col" style={{ transitionDelay: "0ms" }} />
          <div className="preloader-col" style={{ transitionDelay: "85ms" }} />
          <div className="preloader-col" style={{ transitionDelay: "40ms" }} />
          <div className="preloader-col" style={{ transitionDelay: "125ms" }} />
          <div className="preloader-col" style={{ transitionDelay: "170ms" }} />
        </div>
        <div className="preloader-grid-lines">
          <span className="preloader-vline" style={{ left: "20%" }} />
          <span className="preloader-vline" style={{ left: "40%" }} />
          <span className="preloader-vline" style={{ left: "60%" }} />
          <span className="preloader-vline" style={{ left: "80%" }} />
          <span className="preloader-hline" style={{ top: "50%" }} />
        </div>

        {/* Giant Outlined + Liquid-Fill Typographic Numeral Watermark */}
        <div className="preloader-watermark-wrap">
          <span className="preloader-watermark-outline">
            {String(preloaderPct).padStart(2, "0")}
          </span>
          <span
            className="preloader-watermark-fill"
            style={{ clipPath: `inset(${100 - preloaderPct}% 0 0 0)` }}
          >
            {String(preloaderPct).padStart(2, "0")}
          </span>
        </div>

        {/* Opposing Kinetic Typographic Background Ribbons */}
        <div className="preloader-bg-ribbons" aria-hidden="true">
          <div className="preloader-ribbon preloader-ribbon-left">
            <span>ARCHITECTURE · CODE · MOTION · PRECISION · SYSTEMS ·&nbsp;</span>
            <span>ARCHITECTURE · CODE · MOTION · PRECISION · SYSTEMS ·&nbsp;</span>
          </div>
          <div className="preloader-ribbon preloader-ribbon-right">
            <span>INTERFACES · INTELLIGENCE · CRAFT · PERFORMANCE ·&nbsp;</span>
            <span>INTERFACES · INTELLIGENCE · CRAFT · PERFORMANCE ·&nbsp;</span>
          </div>
        </div>

        <div className="preloader-hud">
          <div className="preloader-hud-top">
            <span className="preloader-tag">EDITION // 2026</span>
            <span className="preloader-tag preloader-phase-pill">
              {preloaderPct < 35
                ? "01 — ARCHITECTING"
                : preloaderPct < 75
                ? "02 — CALIBRATING"
                : "03 — LAUNCHING"}
            </span>
            <span className="preloader-tag">HYD · IN</span>
          </div>

          <div className="preloader-typo-stage">
            <div className="preloader-kicker-wrap">
              <span className="preloader-kicker">SYSTEMS &amp; INTERACTIVE DESIGN</span>
            </div>
            <div className="preloader-display-lockup">
              <div className="preloader-word-mask">
                <span className="preloader-word">
                  {"DESIGNING".split("").map((ch, idx) => (
                    <i key={idx} className="preloader-char" style={{ animationDelay: `${idx * 35}ms` }}>
                      {ch}
                    </i>
                  ))}
                </span>
              </div>
              <div className="preloader-word-mask preloader-word-row">
                <span className="preloader-word preloader-word-delay">
                  {"SYSTEMS".split("").map((ch, idx) => (
                    <i key={idx} className="preloader-char" style={{ animationDelay: `${220 + idx * 35}ms` }}>
                      {ch}
                    </i>
                  ))}
                </span>
                <span className="preloader-script-mark">in motion</span>
              </div>
            </div>
            <div className="preloader-graphic-rule">
              <div className="preloader-rule-fill" style={{ transform: `scaleX(${preloaderPct / 100})` }} />
            </div>
          </div>

          <div className="preloader-hud-bottom">
            <div className="preloader-marquee">
              <div className="preloader-marquee-track">
                <span>FULL-STACK ARCHITECTURE · APPLIED AI · INTERACTIVE MOTION · PRODUCTION SYSTEMS ·&nbsp;</span>
                <span>FULL-STACK ARCHITECTURE · APPLIED AI · INTERACTIVE MOTION · PRODUCTION SYSTEMS ·&nbsp;</span>
              </div>
            </div>
            <div className="preloader-big-pct">
              {String(preloaderPct).padStart(2, "0")}<span>%</span>
            </div>
          </div>
        </div>
      </div>

      <SmoothCursor />
      <div className="scroll-progress" aria-hidden="true" />

      {/* Redesigned Floating Architectural Navbar + Clean MK Logo */}
      <header className={`archive-header ${isScrolled ? "is-scrolled" : ""}`} data-enter>
        <div className="header-inner">
          <div className="header-left">
            <a className="mk-brand-mark" href="#top" aria-label="Back to top">
              <svg className="mk-pure-svg" viewBox="0 0 42 28" fill="none" aria-hidden="true">
                <path d="M3 25V3L12.5 17L22 3V25" className="mk-path-m" />
                <path d="M27.5 3V25M27.5 14.5L38 3M31 11.5L39 25" className="mk-path-k" />
              </svg>
            </a>
          </div>

          <nav className="archive-nav" aria-label="Primary navigation">
            <a href="#about" className={`nav-item ${activeNav === "about" ? "is-active" : ""}`}>
              <span className="nav-text" data-label="ABOUT">ABOUT</span>
            </a>
            <a href="#work" className={`nav-item ${activeNav === "work" ? "is-active" : ""}`}>
              <span className="nav-text" data-label="WORK">WORK</span>
            </a>
            <a href="#experience" className={`nav-item ${activeNav === "experience" ? "is-active" : ""}`}>
              <span className="nav-text" data-label="EXPERIENCE">EXPERIENCE</span>
            </a>
            <a href="#certifications" className={`nav-item ${activeNav === "certifications" ? "is-active" : ""}`}>
              <span className="nav-text" data-label="CERTS">CERTS</span>
            </a>
            <a href="#contact" className={`nav-item ${activeNav === "contact" ? "is-active" : ""}`}>
              <span className="nav-text" data-label="CONTACT">CONTACT</span>
            </a>
            <a href="/Mudavath_Kumar_Resume-.pdf" target="_blank" rel="noreferrer" className="resume-btn">
              <Download style={{ width: 13, height: 13 }} />
              <span>RESUME</span>
            </a>
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label={dark ? "Use light theme" : "Use dark theme"}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="video-hero">
        <WebGLHeroField dark={dark} />
        <div className="hero-kicker" data-enter>FULL STACK DEVELOPER<br />AI / LLM / RAG ENGINEER</div>
        <p className="hero-caption" data-enter>
          Building dependable intelligent systems through deliberate code, strong product thinking and expressive interfaces.
        </p>
        <h1 className="hero-name" aria-label="Mudavath Kumar">
          <span>MUDAVATH</span>
          <span>KUMAR</span>
        </h1>
        <div className="hero-foot" data-enter>
          <span>HYDERABAD, INDIA · AVAILABLE WORLDWIDE</span>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <a href="/Mudavath_Kumar_Resume-.pdf" target="_blank" rel="noreferrer">DOWNLOAD RÉSUMÉ ↓</a>
            <a href="#work">VIEW MY WORK ↓</a>
          </div>
        </div>
      </section>

      {/* Main Panel */}
      <main id="work" className="archive-panel">
        <section id="about" className="archive-about reveal">
          <span>ABOUT</span>
          <h2>Code with rigor.<br />Design with intent.</h2>
          <div>
            <p>Final-year Computer Science student and working engineer focused on full-stack platforms, retrieval systems and applied machine learning.</p>
            <p>I care about systems you can trust — measurable, explainable and pleasant to use.</p>
          </div>
        </section>

        <div className="archive-intro">
          <span>FEATURED WORK · 01—04</span>
          <h2>Systems built<br />to earn trust.</h2>
          <p>Selected engineering systems across<br />AI agents, deep learning, and full-stack platforms.</p>
        </div>

        <ProjectsShowcase onModalToggle={setProjectModalOpen} />

        {/* Animated Counter Stats */}
        <section className="archive-stats">
          {stats.map((s) => (
            <AnimatedCounter
              key={s.label}
              value={s.numericValue}
              suffix={s.suffix}
              label={s.label}
            />
          ))}
        </section>

        <section className="manifesto">
          <span>MANIFESTO / 06</span>
          <p>
            {"Intelligent software should be accountable. I design AI that shows its reasoning, interfaces that feel inevitable, and backends that stay calm under pressure.".split(" ").map((w, i) => (
              <span className="mword" key={i}>{w} </span>
            ))}
          </p>
        </section>
      </main>

      {/* Horizontal Capabilities */}
      <section id="capabilities" className="cap-pin">
        <div className="cap-head">
          <span>CAPABILITIES / 07</span>
          <h2>What I build</h2>
        </div>
        <div className="cap-track">
          {capabilities.map((c) => (
            <article className="cap-card" key={c.n}>
              <span>{c.n}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <ul>{c.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      {/* Archive Panel 2 */}
      <main className="archive-panel archive-panel-2">
        <section id="experience" className="archive-exp">
          <span className="reveal">EXPERIENCE</span>
          {experience.map((e) => (
            <div className="exp-row" key={`${e.org}-${e.role}`}>
              <span>{e.year}</span>
              <h3>{e.role}</h3>
              <div className="exp-org-col">
                <strong>{e.org}</strong>
                {e.location && <small className="exp-location">{e.location}</small>}
              </div>
              <div className="exp-detail-col">
                <p>{e.text}</p>
                {e.highlights && e.highlights.length > 0 && (
                  <ul className="exp-highlights">
                    {e.highlights.map((item) => (
                      <li key={item}>
                        <span className="exp-check" aria-hidden="true">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {e.skills && e.skills.length > 0 && (
                  <div className="exp-skills">
                    {e.skills.map((skill) => (
                      <span key={skill} className="exp-skill-pill">{skill}</span>
                    ))}
                  </div>
                )}
                {e.meta && <p className="exp-meta">{e.meta}</p>}
              </div>
            </div>
          ))}
        </section>

        <section className="education">
          <span className="reveal">EDUCATION</span>
          {education.map((item) => (
            <article className="education-row reveal" key={item.degree}>
              <span>{item.period}</span>
              <div>
                <h3>{item.degree}</h3>
                <strong>{item.school}</strong>
                <p>{item.focus}</p>
              </div>
            </article>
          ))}
        </section>

        {/* Certifications with Clickable Lightbox */}
        <section id="certifications" className="certifications" onPointerLeave={() => setActiveCertificate(null)}>
          <div className="cert-head reveal">
            <div>
              <span>CREDENTIALS</span>
              <p className="cert-subtitle">Click any certificate to inspect full resolution</p>
            </div>
            <strong>ALL · 20</strong>
          </div>
          <div className="cert-list">
            {certifications.map((item, index) => (
              <div
                className="cert-row"
                key={item.title}
                role="button"
                tabIndex={0}
                onClick={() => setLightboxIndex(index)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setLightboxIndex(index); }}
                onPointerEnter={() => setActiveCertificate(index)}
                onPointerMove={moveCertificatePreview}
                aria-label={`View certificate: ${item.title}`}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>
                  <span className="cert-title">{item.title}</span>
                  <ArrowUpRight className="cert-arrow" aria-hidden="true" />
                </p>
                <em>{item.issuer}</em>
                <small>{item.year}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="process">
          <span className="reveal">PROCESS / 09</span>
          <div className="process-grid">
            {process.map((p) => (
              <div className="process-step reveal" key={p.n}>
                <strong>{p.n}</strong>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="stack">
          <span className="reveal">TECHNICAL SKILLS</span>
          <div className="stack-grid">
            {stack.map((g) => (
              <div className="stack-col reveal" key={g.group}>
                <h3>{g.group}</h3>
                {g.items.map((i) => <p key={i}>{i}</p>)}
              </div>
            ))}
          </div>
        </section>

        <section className="profiles">
          <div className="profiles-head reveal">
            <span>CODING PROFILES</span>
            <h2>Find me online.</h2>
          </div>
          <div className="profiles-grid">
            {profiles.map(([label, url]) => (
              <a className="reveal" key={label} href={url} target="_blank" rel="noreferrer">
                <span>{label}</span>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>

        <section className="skill-reel">
          <div>REACT · TYPESCRIPT · PYTHON · FASTAPI · LANGCHAIN · NODE.JS · MONGODB · SQL · GO · DOCKER ·&nbsp;</div>
          <div aria-hidden="true">REACT · TYPESCRIPT · PYTHON · FASTAPI · LANGCHAIN · NODE.JS · MONGODB · SQL · GO · DOCKER ·&nbsp;</div>
        </section>
      </main>

      {/* Outro & Typographical Contact Section */}
      <section id="contact" className="archive-outro">
        <div className="view-overlay" aria-hidden="true" />
        
        <div className="contact-top">
          <div className="contact-kicker-row">
            <p className="contact-avail">04 / AVAILABLE FOR SOFTWARE ENGINEERING &amp; AI ROLES</p>
            <span className="contact-coord">17.3850° N · 78.4867° E</span>
          </div>
          <a href="mailto:kc893825@gmail.com" className="contact-headline contact-typo-hero">
            <span className="ct-line">LET&apos;S</span>
            <span className="ct-line ct-line-mix">
              <span>BUILD</span>
              <em className="ct-script">something</em>
            </span>
            <span className="ct-line ct-line-end">
              <span>REMARKABLE.</span>
              <ArrowUpRight className="ct-arrow" />
            </span>
          </a>
        </div>

        {/* Direct Message Card */}
        <div className="contact-box-grid">
          <div className="contact-card">
            <span className="contact-card-sub">DIRECT INQUIRY</span>
            <h3>Send a Message</h3>
            
            <div className="category-pills">
              {["Full-time Role", "Freelance / Project", "Collaboration", "Quick Hello"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill-btn ${formCategory === cat ? "is-selected" : ""}`}
                  onClick={() => setFormCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {formStatus === "success" ? (
              <div className="form-success-card">
                <div className="success-icon-badge">
                  <Check style={{ width: 22, height: 22 }} />
                </div>
                <h4>Message Delivered to Kumar!</h4>
                <p>
                  Thank you for reaching out{formName ? `, ${formName}` : ""}. Your note was transmitted directly to my inbox via Formspree. I typically review and respond within 24 hours.
                </p>
                <button
                  type="button"
                  className="btn-send-another"
                  onClick={() => {
                    setFormStatus("idle");
                    setFormMessage("");
                  }}
                >
                  <span>SEND ANOTHER MESSAGE</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="interactive-form">
                <div className="form-row">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    required
                  />
                </div>
                <textarea
                  name="message"
                  placeholder="Tell me about your opportunity, project or inquiry..."
                  rows={3}
                  value={formMessage}
                  onChange={(e) => setFormMessage(e.target.value)}
                  required
                />
                <div className="form-actions">
                  <button
                    type="submit"
                    className="form-submit-btn"
                    disabled={formStatus === "submitting"}
                  >
                    <span>{formStatus === "submitting" ? "Delivering Note..." : "Send Message"}</span>
                    <Send style={{ width: 14, height: 14 }} />
                  </button>
                  <button
                    type="button"
                    onClick={copyEmailToClipboard}
                    className="copy-email-btn"
                  >
                    {copiedEmail ? <Check style={{ width: 14, height: 14, color: "var(--primary)" }} /> : <Copy style={{ width: 14, height: 14 }} />}
                    <span>{copiedEmail ? "Email Copied!" : "Copy Email"}</span>
                  </button>
                </div>
                {formStatus === "error" && (
                  <div className="form-error-banner">
                    <span>{formErrorMsg}</span>
                    <a href={`mailto:kc893825@gmail.com?subject=${encodeURIComponent(`[${formCategory}] Portfolio Inquiry`)}&body=${encodeURIComponent(formMessage)}`}>
                      Open mail client instead →
                    </a>
                  </div>
                )}
              </form>
            )}
          </div>

          <div className="contact-info-card">
            <span className="contact-card-sub">DIRECT CONTACT</span>
            <div className="direct-links-list">
              <a className="view-btn" href="mailto:kc893825@gmail.com">
                <span>kc893825@gmail.com</span>
                <ArrowUpRight style={{ width: 14, height: 14 }} />
              </a>
              <a className="view-btn" href="tel:+917569055938">
                <span>+91 75690 55938</span>
                <ArrowUpRight style={{ width: 14, height: 14 }} />
              </a>
              <a className="view-btn" href="/Mudavath_Kumar_Resume-.pdf" target="_blank" rel="noreferrer">
                <span>DOWNLOAD RÉSUMÉ</span>
                <Download style={{ width: 14, height: 14 }} />
              </a>
            </div>
            <div className="location-box">
              <span className="location-label">LOCATION</span>
              <p>Hyderabad, Telangana, India</p>
              <small>UTC+05:30 · Open to Remote & Relocation</small>
            </div>
          </div>
        </div>

        <footer>
          <span>MUDAVATH KUMAR</span>
          <a href="https://github.com/Mudavath-kumar" target="_blank" rel="noreferrer">GITHUB</a>
          <a href="https://linkedin.com/in/mudavath-kumar-mudavath-kumar" target="_blank" rel="noreferrer">LINKEDIN</a>
        </footer>
      </section>

      {/* Floating Certificate Preview sheet on mouse move */}
      <div ref={certificatePreview} className={`certificate-preview ${activeCertificate !== null && lightboxIndex === null ? "is-visible" : ""}`} aria-hidden="true">
        <div className="certificate-preview-media">
          {certifications.map((item, index) => (
            <img key={item.title} src={item.image} alt="" loading="lazy" className={index === activeCertificate ? "is-active" : ""} />
          ))}
          <div className="certificate-preview-shade" />
        </div>
        <span>{activeCertificate !== null ? certifications[activeCertificate]?.title : ""}</span>
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      {lightboxIndex !== null && currentCert && (
        <div className="cert-modal-backdrop" onClick={() => setLightboxIndex(null)}>
          <div className="cert-modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="cert-modal-header">
              <div className="cert-modal-index">
                <span>CERTIFICATE {String(lightboxIndex + 1).padStart(2, "0")} / {certifications.length}</span>
              </div>
              <div className="cert-modal-actions">
                <a
                  href={currentCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="cert-modal-link"
                  title="Open original file in new tab"
                >
                  <ExternalLink style={{ width: 16, height: 16 }} />
                  <span>Full Size</span>
                </a>
                <button
                  type="button"
                  className="cert-modal-close"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close dialog"
                >
                  <X style={{ width: 20, height: 20 }} />
                </button>
              </div>
            </div>

            <div className="cert-modal-body">
              <button
                type="button"
                className="cert-nav-btn cert-nav-prev"
                onClick={() => setLightboxIndex((lightboxIndex - 1 + certifications.length) % certifications.length)}
                aria-label="Previous certificate"
              >
                <ChevronLeft style={{ width: 24, height: 24 }} />
              </button>

              <div className="cert-modal-image-wrap">
                <img
                  src={currentCert.image}
                  alt={`Certificate: ${currentCert.title}`}
                  className="cert-modal-img"
                />
              </div>

              <button
                type="button"
                className="cert-nav-btn cert-nav-next"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % certifications.length)}
                aria-label="Next certificate"
              >
                <ChevronRight style={{ width: 24, height: 24 }} />
              </button>
            </div>

            <div className="cert-modal-footer">
              <div>
                <h3>{currentCert.title}</h3>
                <p>{currentCert.issuer} · {currentCert.year}</p>
              </div>
              <span className="cert-modal-tip">Tip: Use ← → keys to browse, ESC to close</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Back to Top button */}
      <button
        type="button"
        className={`back-to-top-btn ${showBackToTop ? "is-shown" : ""}`}
        onClick={() => {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0);
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
        aria-label="Back to top"
      >
        <ArrowUp style={{ width: 18, height: 18 }} />
      </button>
    </div>
  );
}
