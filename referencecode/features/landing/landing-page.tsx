"use client";

import Image from "next/image";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  CircleDot,
  FileCode2,
  Github,
  GitPullRequest,
  Layers3,
  LineChart,
  MessageSquareText,
  Play,
  Radar,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Workflow
} from "lucide-react";
import { Logo } from "@/components/logo";
import { ParticleField } from "@/components/animations/particle-field";
import { WaveLines } from "@/components/animations/wave-lines";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { cn } from "@/lib/utils";

const navItems = ["Product", "Architecture", "Customers", "Security", "Docs"];

const trustedLogos = [
  "Vercel",
  "Supabase",
  "Linear",
  "PostHog",
  "Neon",
  "OpenAI",
  "Raycast",
  "PlanetScale",
  "WorkOS",
  "Turso"
];

const howItWorks = [
  {
    label: "Step 01",
    title: "Import Repository",
    description: "Connect GitHub or upload a ZIP. The analyzer maps files, frameworks, services, and ownership boundaries.",
    icon: Github
  },
  {
    label: "Step 02",
    title: "AI Analyzes Architecture",
    description: "Specialized agents inspect auth, APIs, database access, rendering, dependencies, and generated code patterns.",
    icon: BrainCircuit
  },
  {
    label: "Step 03",
    title: "Ship Production Improvements",
    description: "Get prioritized refactors, scorecards, repo chat answers, and documentation your team can act on.",
    icon: GitPullRequest
  }
];

const features = [
  {
    title: "AI Technical Debt Detection",
    description: "Find duplicated logic, oversized files, brittle boundaries, and generated code smells before they fossilize.",
    icon: Radar,
    className: "lg:col-span-2"
  },
  {
    title: "Production Readiness Score",
    description: "Track architecture, security, scalability, maintainability, and AI code quality from one control room.",
    icon: LineChart
  },
  {
    title: "AI Repo Chat",
    description: "Ask how auth works, where API logic lives, or why a route is slow. Answers cite project context.",
    icon: MessageSquareText
  },
  {
    title: "Architecture Visualization",
    description: "Explore live dependency graphs for files, components, APIs, data models, and services.",
    icon: Workflow,
    className: "lg:row-span-2"
  },
  {
    title: "Security Analysis",
    description: "Flag unguarded endpoints, secret exposure risks, weak policies, and missing webhook verification.",
    icon: ShieldCheck
  },
  {
    title: "Refactor Suggestions",
    description: "Turn AI findings into crisp engineering work: hooks, services, queues, cache layers, and schema fixes.",
    icon: Layers3,
    className: "lg:col-span-2"
  },
  {
    title: "AI README Generator",
    description: "Create architecture docs, onboarding notes, and system explanations from the latest repo analysis.",
    icon: FileCode2
  }
];

const scoreCards = [
  ["Architecture", 88, "Boundary quality"],
  ["Security", 82, "Auth and API risk"],
  ["Scalability", 79, "Load readiness"],
  ["Maintainability", 91, "Team velocity"],
  ["AI Quality", 76, "Generated code hygiene"]
] as const;

const testimonials = [
  {
    name: "Maya Raman",
    role: "VP Engineering, Northstar Cloud",
    quote:
      "ExplainMyCode gives our team the architectural read we used to wait weeks for. It turns messy AI-generated modules into a clear migration path."
  },
  {
    name: "Leo Martins",
    role: "Staff Engineer, AtlasPay",
    quote:
      "The repo chat is shockingly practical. I can ask how data reaches a component and get the exact route, model, and risk summary."
  },
  {
    name: "Priya Shah",
    role: "Founder, LaunchLayer",
    quote:
      "We use it before investor demos. The readiness score tells us what to fix before a technical buyer asks the painful questions."
  },
  {
    name: "Jon Bell",
    role: "Platform Lead, Orbit Works",
    quote:
      "It feels like a senior architect joined every pull request and read the whole repository first."
  }
];

const faqs = [
  {
    question: "Can ExplainMyCode analyze private GitHub repositories?",
    answer:
      "Yes. The product architecture supports GitHub OAuth, scoped repository import, and workspace-level access control through Better Auth and Prisma."
  },
  {
    question: "Does it work with ZIP uploads?",
    answer:
      "Yes. The upload endpoint extracts source files from ZIP archives, detects frameworks, and runs the same analysis pipeline used by GitHub imports."
  },
  {
    question: "Which AI providers are supported?",
    answer:
      "The provider layer supports OpenAI, Claude, Groq, and a local mock mode for demos or development without API keys."
  },
  {
    question: "Can teams collaborate on analyses?",
    answer:
      "Yes. Workspaces, memberships, invitations, shared projects, and repo chat messages are modeled in the database schema."
  }
];

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-void text-ink">
      <HeroSection />
      <TrustedSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DashboardPreviewSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-void/72 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              href={`#${item.toLowerCase()}`}
              key={item}
              className="rounded-md px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-ink/62 transition hover:bg-white/7 hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden sm:inline-flex" asChild>
            <Link href="/sign-in">Sign in</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">
              Analyze Repository
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 18 });
  const rotateX = useTransform(springY, [-220, 220], [6, -6]);
  const rotateY = useTransform(springX, [-220, 220], [-8, 8]);

  return (
    <section
      className="relative min-h-screen overflow-hidden pt-24"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left - rect.width / 2);
        mouseY.set(event.clientY - rect.top - rect.height / 2);
      }}
    >
      <SiteHeader />
      <div className="absolute inset-0 grid-surface opacity-60" />
      <div className="absolute inset-0 dot-surface opacity-35" />
      <ParticleField />
      <div className="absolute left-0 right-0 top-20 h-8 ruler-x opacity-25" />
      <div className="relative mx-auto grid min-h-[calc(100vh-6rem)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <Badge className="mb-6 border-mint/24 bg-mint/8 text-mint">
            <Sparkles className="h-3.5 w-3.5" />
            AI Software Architect for Modern Codebases
          </Badge>
          <h1 className="max-w-4xl text-balance text-6xl font-semibold tracking-[-0.04em] text-white sm:text-7xl lg:text-[7.8rem] lg:leading-[0.88]">
            Your AI Software Architect.
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-8 text-ink/68 sm:text-xl">
            Analyze AI-generated codebases, detect technical debt, and improve production readiness instantly.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                <Github className="h-5 w-5" />
                Analyze Repository
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="#product">
                <Play className="h-5 w-5" />
                Watch Demo
              </a>
            </Button>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10">
            {["18k files/min", "42 debt signals", "5 AI providers"].map((stat) => (
              <div key={stat} className="bg-void/80 px-4 py-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan/70">{stat}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="relative min-h-[540px]"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.9, ease: "easeOut" }}
        >
          <div className="absolute inset-x-10 top-8 h-72 rounded-full border border-cyan/20 opacity-70 blur-[1px]" />
          <div className="absolute right-4 top-12 h-64 w-64 rounded-full border border-mint/20 opacity-70" />
          <div className="absolute bottom-24 left-8 h-44 w-44 rounded-full border border-pink/20" />
          <motion.div
            className="absolute inset-0 flex items-end justify-center"
            animate={{ y: [0, -18, 0], x: [0, 8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/lizard-mobile.avif"
              alt="ExplainMyCode AI animated code architect creature"
              width={905}
              height={955}
              priority
              className="relative z-10 h-auto w-[min(100%,620px)] animate-breathe object-contain drop-shadow-[0_0_48px_rgba(110,231,183,.28)]"
            />
            <span className="absolute right-[28%] top-[34%] z-20 h-3 w-3 rounded-full bg-mint shadow-[0_0_22px_8px_rgba(110,231,183,.55)]" />
          </motion.div>

          <motion.div
            className="absolute left-0 top-24 z-20 w-64 glass-panel p-4"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mint">Scanning</span>
              <ScanLine className="h-4 w-4 text-cyan" />
            </div>
            <div className="space-y-2 font-mono text-xs text-ink/70">
              <p>auth.flow.tsx ..... mapped</p>
              <p>api/billing ....... guarded</p>
              <p>db.schema ......... indexed</p>
            </div>
          </motion.div>

          <motion.div
            className="absolute bottom-14 right-0 z-20 w-72 glass-panel p-4"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-3">
              <ProgressRing value={88} size={82} stroke={7} />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan">Production Readiness</p>
                <p className="mt-1 text-sm text-ink/70">Strong architecture with queue extraction recommended.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustedSection() {
  return (
    <section className="border-y border-white/10 bg-white/[0.03] py-7">
      <div className="mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="mb-4 text-center font-mono text-xs uppercase tracking-[0.22em] text-ink/48">
          Trusted by teams building with AI-generated code
        </div>
        <div className="flex animate-marquee gap-3 whitespace-nowrap">
          {[...trustedLogos, ...trustedLogos].map((logo, index) => (
            <span
              key={`${logo}-${index}`}
              className="inline-flex min-w-40 items-center justify-center border border-white/10 bg-white/[0.04] px-8 py-4 text-lg font-semibold text-ink/54"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionIntro({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.55 }}
      className="mx-auto max-w-3xl text-center"
    >
      <Badge className="mb-5">{eyebrow}</Badge>
      <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">{title}</h2>
      <p className="mt-5 text-pretty text-base leading-7 text-ink/62 sm:text-lg">{description}</p>
    </motion.div>
  );
}

function HowItWorksSection() {
  return (
    <section id="product" className="relative py-28">
      <div className="absolute inset-0 grid-surface opacity-35" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="How it works"
          title="From unknown repo to production plan."
          description="ExplainMyCode builds a system map first, then lets AI agents reason over the codebase like a senior architecture review."
        />
        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {howItWorks.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-lg border border-white/12 bg-white/[0.045] p-6"
            >
              <div className="absolute inset-0 bg-grid-fine bg-[length:36px_36px] opacity-25" />
              <div className="relative">
                <div className="mb-12 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-mint">{step.label}</span>
                  <step.icon className="h-6 w-6 text-cyan transition group-hover:scale-110" />
                </div>
                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-6 text-ink/62">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="architecture" className="relative border-y border-white/10 bg-carbon/50 py-28">
      <div className="absolute inset-0 dot-surface opacity-25" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Capabilities"
          title="Everything a modern repo review needs."
          description="A complete analysis layer for AI-assisted teams, large repositories, and products racing toward production."
        />
        <div className="mt-16 grid auto-rows-[240px] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              whileHover={{ y: -5, scale: 1.01 }}
              className={cn(
                "group relative overflow-hidden rounded-lg border border-white/12 bg-void/72 p-5 shadow-2xl",
                feature.className
              )}
            >
              <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(34,211,238,.18),transparent_36%,rgba(244,114,182,.12))] opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-mint/70 to-transparent" />
              <feature.icon className="relative h-8 w-8 text-mint" />
              <div className="relative mt-10">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">{feature.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-ink/62">{feature.description}</p>
              </div>
              <div className="absolute bottom-5 right-5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/54">
                EMC/{String(index + 1).padStart(2, "0")}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardPreviewSection() {
  return (
    <section className="relative py-28">
      <div className="absolute inset-0 grid-surface opacity-35" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Live dashboard"
          title="An enterprise-grade control room for code quality."
          description="Scores, dependency maps, AI issues, refactor plans, and repo chat live in one focused product surface."
        />

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mt-16 overflow-hidden rounded-xl border border-white/14 bg-[#080B12] shadow-[0_40px_120px_rgba(0,0,0,.45)]"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-pink" />
              <span className="h-3 w-3 rounded-full bg-limepulse" />
              <span className="h-3 w-3 rounded-full bg-mint" />
              <span className="ml-3 font-mono text-xs uppercase tracking-[0.18em] text-ink/50">neon-commerce-ai</span>
            </div>
            <Badge className="border-mint/20 bg-mint/8 text-mint">Live analysis</Badge>
          </div>
          <div className="grid min-h-[620px] lg:grid-cols-[260px_1fr]">
            <aside className="hidden border-r border-white/10 bg-white/[0.025] p-4 lg:block">
              {["Overview", "Architecture", "Technical Debt", "AI Suggestions", "Repo Chat", "Security"].map(
                (item, index) => (
                  <div
                    key={item}
                    className={cn(
                      "mb-2 flex items-center gap-3 rounded-md px-3 py-3 text-sm text-ink/58",
                      index === 0 && "bg-mint/10 text-white"
                    )}
                  >
                    <CircleDot className="h-4 w-4 text-cyan" />
                    {item}
                  </div>
                )
              )}
            </aside>
            <div className="grid gap-4 p-4 lg:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 lg:col-span-1">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan/70">Production Score</p>
                <div className="mt-6 flex items-center justify-center">
                  <ProgressRing value={84} size={154} stroke={12} />
                </div>
                <div className="mt-6 space-y-3">
                  {scoreCards.map(([label, value, detail]) => (
                    <div key={label}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-ink/68">{label}</span>
                        <span className="font-mono text-mint">{value}</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full rounded-full bg-gradient-to-r from-cyan via-mint to-pink" style={{ width: `${value}%` }} />
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/36">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] p-5 lg:col-span-2">
                <div className="absolute inset-0 bg-grid-fine bg-[length:48px_48px] opacity-25" />
                <div className="relative flex items-center justify-between">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan/70">Dependency Graph</p>
                  <Badge>React Flow</Badge>
                </div>
                <div className="relative mt-12 h-72">
                  {[
                    ["App Router", "left-[8%] top-[34%]", "bg-cyan/18 text-cyan"],
                    ["API Layer", "left-[42%] top-[12%]", "bg-mint/18 text-mint"],
                    ["Prisma", "left-[68%] top-[38%]", "bg-pink/18 text-pink"],
                    ["Better Auth", "left-[32%] top-[62%]", "bg-violet/20 text-violet"],
                    ["AI Providers", "left-[58%] top-[70%]", "bg-limepulse/15 text-limepulse"]
                  ].map(([label, position, color]) => (
                    <div
                      key={label}
                      className={cn("absolute rounded-md border border-white/12 px-4 py-3 text-sm shadow-glow", position, color)}
                    >
                      {label}
                    </div>
                  ))}
                  <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                    <path d="M150 130 C250 30 360 80 470 65" stroke="#22D3EE" strokeOpacity=".45" fill="none" />
                    <path d="M470 75 C555 95 610 116 720 142" stroke="#6EE7B7" strokeOpacity=".45" fill="none" />
                    <path d="M260 205 C340 160 420 138 482 86" stroke="#A855F7" strokeOpacity=".45" fill="none" />
                    <path d="M564 225 C610 200 645 177 710 164" stroke="#F472B6" strokeOpacity=".45" fill="none" />
                  </svg>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 lg:col-span-2">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-pink/80">AI Issues</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {["Repeated auth guards", "Missing chat index", "Oversized dashboard shell"].map((issue, index) => (
                    <div key={issue} className="rounded-md border border-white/10 bg-void/72 p-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mint">
                        Severity {index === 1 ? "critical" : "medium"}
                      </span>
                      <p className="mt-3 text-sm font-medium text-white">{issue}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] p-5">
                <div className="absolute inset-x-0 top-0 h-20 animate-scan bg-gradient-to-b from-cyan/0 via-cyan/18 to-cyan/0" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Repo Chat</p>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="rounded-md bg-white/8 p-3 text-ink/70">How does auth work?</div>
                  <div className="rounded-md bg-mint/12 p-3 text-mint">
                    OAuth callbacks create sessions, then route policies gate repository actions by workspace membership.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section id="customers" className="relative border-y border-white/10 bg-white/[0.035] py-28">
      <div className="absolute inset-0 dot-surface opacity-25" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="Teams"
          title="Built for engineers who inherited a lot of code."
          description="From founder-led teams to platform groups, ExplainMyCode turns sprawling repositories into shared understanding."
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="min-h-64 bg-void/88 p-7"
            >
              <blockquote className="text-lg leading-8 text-ink/78">{testimonial.quote}</blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-white/12 bg-gradient-to-br from-cyan/20 to-pink/20 font-mono text-xs text-white">
                  {testimonial.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{testimonial.name}</span>
                  <span className="block text-xs text-ink/48">{testimonial.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="docs" className="relative py-28">
      <div className="absolute inset-0 grid-surface opacity-25" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          eyebrow="FAQ"
          title="Questions before your first analysis."
          description="The platform is designed for secure imports, AI provider flexibility, and production deployment on Vercel."
        />
        <Accordion.Root type="single" collapsible className="mt-14 divide-y divide-white/10 rounded-lg border border-white/10 bg-white/[0.04]">
          {faqs.map((faq, index) => (
            <Accordion.Item key={faq.question} value={`faq-${index}`}>
              <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-medium text-white">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-cyan transition group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
              <Accordion.Content className="overflow-hidden px-5 pb-5 text-sm leading-7 text-ink/62 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                {faq.answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-carbon py-28">
      <div className="absolute inset-0 grid-surface opacity-35" />
      <WaveLines />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Badge className="border-limepulse/30 bg-limepulse/8 text-limepulse">Production gate</Badge>
        <h2 className="mt-6 text-balance text-5xl font-semibold tracking-[-0.04em] text-white sm:text-7xl">
          Stop shipping technical debt.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink/68">
          Give your team an AI architect that understands the repo, explains the system, and turns risk into shippable engineering work.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Start analysis
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/sign-in">
              Connect workspace
              <Workflow className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#070A11] py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_2fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-6 text-ink/50">
            AI-powered codebase analysis for developers shipping modern software with confidence.
          </p>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-mint">Operational</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {[
            ["Product", "Overview", "Architecture", "Repo Chat"],
            ["Company", "Customers", "Security", "Careers"],
            ["Resources", "Docs", "API", "Guides"],
            ["Support", "Status", "Privacy", "Terms"]
          ].map(([title, ...links]) => (
            <div key={title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white">{title}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-ink/50 transition hover:text-cyan">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
