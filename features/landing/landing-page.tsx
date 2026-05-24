"use client";

import Image from "next/image";
import Link from "next/link";
import * as Accordion from "@radix-ui/react-accordion";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Boxes,
  ChevronDown,
  Code2,
  FileCode2,
  Github,
  GitPullRequest,
  ScanLine,
  ShieldCheck,
  Workflow
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const logos = ["Vercel", "Supabase", "Linear", "PostHog", "Neon", "OpenAI", "Retool", "NVIDIA", "Brex", "Mintlify", "WorkOS", "Klaviyo"];

const examples = [
  ["NOVA UI", "app/(dashboard)/repo-chat.tsx", "Repeated prompt guards create divergent auth paths"],
  ["MetaRuntime", "server/analyze/worker.ts", "Queue-free analyzer blocks large repository imports"],
  ["Solara DB", "prisma/schema.prisma", "Missing compound index slows project chat history"]
] as const;

const workflow = [
  ["01", "Import your repo", "Connect GitHub or upload a ZIP. ExplainMyCode builds a file, API, component, auth, and database map.", Github],
  ["02", "Index the architecture", "Agents inspect boundaries, imports, data access, generated code, and security-sensitive routes.", Workflow],
  ["03", "Review production risk", "Get scorecards, issue cards, refactor steps, README docs, and repo-aware chat answers.", GitPullRequest]
] as const;

const stackWays = [
  ["01", "Fix in your IDE", "Send exact issue context to Cursor, Claude Code, Codex, or your internal agent.", Code2],
  ["02", "Repo intelligence layer", "Use one shared graph for architecture, technical debt, onboarding, and review.", Boxes],
  ["03", "AI README generator", "Create architecture docs and developer onboarding from the latest analysis.", FileCode2],
  ["04", "Readiness gates", "Turn architecture, security, and AI quality scores into merge-ready checks.", ShieldCheck]
] as const;

const testimonials = [
  ["MAYA RAMAN", "VP Eng · Northstar", "ExplainMyCode gives our team the architectural read we used to wait weeks for. It turns messy AI-generated modules into a clear migration path."],
  ["LEO MARTINS", "Staff Eng · AtlasPay", "The repo chat is shockingly practical. I can ask how data reaches a component and get the route, model, and risk summary."],
  ["PRIYA SHAH", "Founder · LaunchLayer", "We use it before investor demos. The readiness score tells us what to fix before a technical buyer asks painful questions."],
  ["JON BELL", "Platform Lead · Orbit", "It feels like a senior architect joined every pull request and read the whole repository first."],
  ["NOOR KHAN", "Security Eng · Flux", "The security findings are specific enough to become tickets without a translation meeting."],
  ["AVERY CHEN", "AI Lead · WorkOS", "It catches the subtle generated-code repetition that humans stop seeing after a long sprint."]
] as const;

const faqs = [
  ["Can ExplainMyCode analyze private repositories?", "Yes. The architecture supports GitHub OAuth, scoped imports, workspaces, and role-based project sharing."],
  ["Does it support ZIP uploads?", "Yes. ZIP upload runs through the same source extraction, framework detection, and analysis pipeline."],
  ["Which AI providers are supported?", "OpenAI, Claude, Groq, and local mock mode are wired through a provider abstraction."],
  ["Is the product Vercel-ready?", "Yes. It uses Next.js App Router, route handlers, server actions, Prisma, and environment-based provider configuration."]
] as const;

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-paper text-ink">
      <SiteHeader />
      <Hero />
      <LogoStrip />
      <QuoteBand />
      <DarkExamples />
      <WorkflowSection />
      <StackSection />
      <DashboardPreview />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-[#f7f8f6]/92 backdrop-blur-xl">
      <div className="mx-auto flex h-[88px] max-w-[1920px] items-center justify-between px-6 lg:px-10">
        <Logo compact />
        <nav className="hidden items-center gap-12 lg:flex">
          {["Examples", "Pricing", "Features", "Enterprise", "Blog", "Resources"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="flex items-center gap-2 font-mono text-sm uppercase tracking-[0.16em] text-ink/78 transition hover:text-ink">
              {item === "Pricing" ? "$" : item === "Features" ? "✧" : item === "Enterprise" ? "▥" : item === "Blog" ? "▱" : "▣"}
              {item}
              {item === "Features" || item === "Resources" ? <ChevronDown className="h-4 w-4" /> : null}
            </a>
          ))}
        </nav>
        <div className="flex items-center">
          <Button variant="secondary" className="hidden sm:inline-flex" asChild>
            <Link href="/sign-in">Contact Sales</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Sign up</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(useTransform(mouseX, [-600, 600], [-18, 18]), { stiffness: 80, damping: 18 });
  const y = useSpring(useTransform(mouseY, [-400, 400], [-12, 12]), { stiffness: 80, damping: 18 });

  return (
    <section
      className="relative min-h-screen overflow-hidden border-b border-ink/12 bg-[#f6f7f5] pt-[88px]"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left - rect.width / 2);
        mouseY.set(event.clientY - rect.top - rect.height / 2);
      }}
    >
      <div className="absolute inset-0 plus-surface opacity-75" />
      <div className="absolute inset-x-0 bottom-0 h-10 border-y border-ink/10 bg-[#eef1ef] ruler-x" />
      <div className="absolute -right-[4vw] bottom-0 top-28 z-10 w-[56vw] min-w-[620px]">
        <motion.div style={{ x, y }} className="absolute inset-0 flex items-end justify-end">
          <Image
            src="/lizard-mobile.avif"
            alt="ExplainMyCode AI code reviewer creature"
            width={905}
            height={955}
            priority
            className="h-auto w-[min(58vw,900px)] object-contain drop-shadow-[0_0_22px_rgba(45,226,157,.45)]"
          />
          <span className="absolute left-[34%] top-[14%] h-5 w-8 rotate-12 bg-[radial-gradient(circle,#3b3a50_1px,transparent_2px)] bg-[length:4px_4px] drop-shadow-[0_0_14px_rgba(45,226,157,.55)]" />
        </motion.div>
      </div>
      <div className="relative z-20 mx-auto flex min-h-[calc(100vh-88px)] max-w-[1920px] flex-col justify-between px-6 pb-20 pt-16 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <h1 className="max-w-4xl text-[5rem] font-black leading-[0.94] tracking-[-0.055em] text-ink sm:text-[7rem] lg:text-[8.8rem] xl:text-[10rem]">
            Your AI Code Architect.
          </h1>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.7 }} className="mb-8 max-w-3xl">
          <p className="text-2xl leading-tight tracking-[-0.02em] text-ink/88 sm:text-3xl">
            AI agents that understand, review, and improve codebases with full architectural context.
          </p>
          <div className="mt-7 flex flex-wrap items-center">
            <Button variant="secondary" size="lg" asChild>
              <Link href="/sign-in">Contact Sales</Link>
            </Button>
            <Button size="lg" asChild>
              <Link href="/dashboard">Start now</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LogoStrip() {
  return (
    <section className="border-b border-ink/12 bg-[#eef1ef]">
      <div className="border-b border-ink/10 py-3 text-center font-mono text-sm uppercase tracking-[0.24em] text-ink/76">
        Over 9,000+ teams use ExplainMyCode
      </div>
      <div className="grid grid-cols-2 divide-x divide-y divide-ink/10 sm:grid-cols-3 lg:grid-cols-6">
        {logos.map((logo) => (
          <div key={logo} className="flex h-20 items-center justify-center px-5 text-2xl font-semibold tracking-[-0.03em] text-ink/45 grayscale">
            {logo}
          </div>
        ))}
      </div>
    </section>
  );
}

function QuoteBand() {
  return (
    <section className="relative border-b border-ink/12 bg-[#f7f8f6] py-24">
      <div className="absolute inset-0 plus-surface opacity-45" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Boxes className="mx-auto mb-8 h-8 w-8 text-ink" />
        <blockquote className="text-balance text-4xl font-black leading-[1.05] tracking-[-0.05em] text-ink sm:text-6xl">
          ExplainMyCode is building the code validation layer so your team can get back to shipping.
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-12 w-12 bg-ink" />
          <div className="text-left">
            <p className="text-lg font-semibold italic text-ink">CTO @ DemoCloud</p>
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-ink/62">ALEX MORGAN</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DarkExamples() {
  return (
    <section id="examples" className="relative overflow-hidden dark-grid px-6 py-28 text-white lg:px-16">
      <div className="absolute inset-x-0 top-0 h-10 ruler-x opacity-35" />
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-5xl font-black tracking-[-0.055em] text-[#ffc3f4] sm:text-7xl">Catch them all</h2>
          <p className="mt-4 text-xl text-[#ffd3fb]/85">From generated-code repetition to security risks and multi-file architecture bugs</p>
          <div className="mx-auto mt-20 inline-flex bg-white/14 px-3 py-1 font-mono text-sm uppercase tracking-[0.24em] text-white/82">
            Three bugs that should not hit prod.
          </div>
        </div>
        <div className="mt-28 grid gap-5 lg:grid-cols-3">
          {examples.map(([org, path, title]) => (
            <article key={org} className="border border-white/14 bg-white/7">
              <div className="p-5">
                <h3 className="text-2xl font-black tracking-[-0.03em]">{org}</h3>
                <div className="mt-4 flex gap-3 font-mono text-xs text-white/72">
                  <span className="border border-white/16 px-2 py-1">☆ 8.6k</span>
                  <span className="border border-white/16 px-2 py-1">⑂ 1.3k</span>
                  <span className="border border-white/16 px-2 py-1">⌘ 3</span>
                </div>
              </div>
              <div className="border-y border-white/14 bg-[#4b485e] p-4 font-mono text-xs text-white/55">{path}</div>
              <div className="space-y-2 bg-[#565468] p-5 font-mono text-sm">
                <div className="h-3 w-[76%] bg-[#d398cc]" />
                <div className="h-3 w-[84%] bg-[#9db8aa]" />
                <div className="h-3 w-[48%] bg-[#9db8aa]" />
              </div>
              <div className="p-5">
                <p className="font-mono text-sm text-white/55">explainmycode</p>
                <h4 className="mt-2 font-bold">{title}</h4>
              </div>
              <div className="border-t border-white/14 py-4 text-center font-mono text-xs uppercase tracking-[0.18em] text-white/55">See fix →</div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button className="bg-[#ffc3f4] text-ink hover:bg-[#ffd8fa]">See more examples</Button>
        </div>
      </div>
      <PixelWave />
    </section>
  );
}

function WorkflowSection() {
  return (
    <section id="features" className="relative dark-grid px-6 py-28 text-[#ffd0fb] lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-mono text-xl uppercase tracking-[0.2em]">[ Agent ]</p>
            <h2 className="mt-4 max-w-4xl text-5xl font-black leading-none tracking-[-0.05em] sm:text-7xl">
              How ExplainMyCode reviews every repo
            </h2>
            <p className="mt-5 max-w-5xl text-2xl leading-tight text-[#ffd0fb]/85">
              ExplainMyCode constructs a graph index of your codebase, then uses specialized agents to catch potential issues humans might miss.
            </p>
          </div>
          <Button className="bg-[#ffc3f4] text-ink hover:bg-[#ffd8fa]">Learn more</Button>
        </div>
        <div className="mt-28 grid gap-8 lg:grid-cols-3">
          {workflow.map(([step, title, body, Icon]) => (
            <article key={step}>
              <div className="hatch flex aspect-[1.55] items-center justify-center border border-white/14 bg-white/6 p-8">
                <div className="relative flex h-28 w-28 items-center justify-center bg-[#5b7cff]">
                  <Icon className="h-12 w-12 text-white" />
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span key={index} className="absolute h-3 w-3 bg-limepulse" style={{ left: `${index % 2 ? 92 : -4}%`, top: `${12 + index * 14}%` }} />
                  ))}
                </div>
              </div>
              <p className="mt-6 font-mono text-sm uppercase tracking-[0.16em] text-mint">Step {step}</p>
              <h3 className="mt-2 text-3xl font-semibold tracking-[-0.04em]">{title}</h3>
              <p className="mt-3 text-lg leading-7 text-[#ffd0fb]/78">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function StackSection() {
  return (
    <section className="relative border-y border-ink/12 bg-[#f7f8f6] py-28">
      <div className="absolute inset-0 plus-surface opacity-45" />
      <div className="relative mx-auto max-w-[1920px] px-6 lg:px-16">
        <div className="flex items-start justify-between gap-8">
          <div>
            <p className="font-mono text-xl uppercase tracking-[0.22em]">[ Your stack ]</p>
            <h2 className="mt-4 text-5xl font-black leading-none tracking-[-0.05em] text-ink sm:text-7xl">
              The central validation layer.
            </h2>
            <p className="mt-5 max-w-6xl text-2xl leading-tight text-ink/78">
              Designed to work seamlessly with every coding agent, ExplainMyCode serves as the unified architecture reviewer for all code changes.
            </p>
          </div>
          <Button variant="secondary" className="hidden lg:inline-flex">Learn more</Button>
        </div>
        <div className="mt-24 border-y border-ink/18">
          <div className="-mt-4 text-center">
            <span className="bg-limepulse/60 px-3 py-1 font-mono text-sm uppercase tracking-[0.22em] text-ink">Ways ExplainMyCode plugs into your workflow</span>
          </div>
          <div className="mt-8 grid divide-y divide-ink/14 border-x border-ink/14 md:grid-cols-2 md:divide-x md:divide-y-0 xl:grid-cols-4">
            {stackWays.map(([number, title, body, Icon]) => (
              <article key={number} className="p-6">
                <div className="hatch flex aspect-[1.25] items-center justify-center border border-ink/14 bg-white/55">
                  <div className="relative flex h-24 w-24 items-center justify-center bg-mint text-ink">
                    <Icon className="h-12 w-12" />
                  </div>
                </div>
                <p className="mt-5 font-mono text-sm text-ink/78">{number}</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-ink">{title}</h3>
                <p className="mt-3 text-lg leading-7 text-ink/72">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardPreview() {
  return (
    <section className="relative bg-[#f7f8f6] px-6 py-28 lg:px-16">
      <div className="absolute inset-0 dot-surface opacity-35" />
      <div className="relative mx-auto max-w-7xl">
        <p className="text-center font-mono text-xl uppercase tracking-[0.22em] text-ink">[ Live product ]</p>
        <h2 className="mx-auto mt-4 max-w-4xl text-center text-5xl font-black leading-none tracking-[-0.055em] text-ink sm:text-7xl">
          A real control room for production readiness
        </h2>
        <div className="mt-16 grid overflow-hidden border border-ink/18 bg-[#ecefed] shadow-[0_24px_80px_rgba(57,56,77,.14)] lg:grid-cols-[260px_1fr]">
          <aside className="border-r border-ink/14 bg-[#f7f8f6] p-5">
            {["Overview", "Architecture", "Technical Debt", "AI Suggestions", "Repo Chat", "Security"].map((item, index) => (
              <div key={item} className={cn("mb-2 flex items-center gap-3 border border-transparent px-3 py-3 font-mono text-sm uppercase tracking-[0.12em] text-ink/65", index === 0 && "border-ink/14 bg-mint/20 text-ink")}>
                <ScanLine className="h-4 w-4" />
                {item}
              </div>
            ))}
          </aside>
          <div className="grid gap-px bg-ink/14 p-px md:grid-cols-3">
            <PreviewPanel title="Production Score" className="md:row-span-2">
              <div className="mt-8 text-[7rem] font-black leading-none tracking-[-0.08em] text-ink">84</div>
              <div className="mt-6 space-y-4">
                {["Architecture", "Security", "Scalability", "AI Quality"].map((label, index) => (
                  <div key={label}>
                    <div className="flex justify-between font-mono text-xs uppercase tracking-[0.14em] text-ink/62"><span>{label}</span><span>{[88, 82, 79, 76][index]}</span></div>
                    <div className="mt-2 h-3 bg-white"><div className="h-full bg-mint" style={{ width: `${[88, 82, 79, 76][index]}%` }} /></div>
                  </div>
                ))}
              </div>
            </PreviewPanel>
            <PreviewPanel title="Architecture Map" className="md:col-span-2">
              <div className="relative mt-8 h-72 overflow-hidden border border-ink/12 bg-white/60 plus-surface">
                {["App Router", "API Layer", "Prisma", "Auth", "AI"].map((item, index) => (
                  <span key={item} className="absolute border border-ink/20 bg-[#f7f8f6] px-4 py-3 font-mono text-sm text-ink shadow-sm" style={{ left: `${[8, 42, 68, 30, 56][index]}%`, top: `${[35, 14, 40, 66, 70][index]}%` }}>
                    {item}
                  </span>
                ))}
              </div>
            </PreviewPanel>
            <PreviewPanel title="AI Issues">
              <ul className="mt-5 space-y-3 text-lg font-semibold text-ink">
                <li>Repeated auth guards</li>
                <li>Missing chat index</li>
                <li>Oversized shell</li>
              </ul>
            </PreviewPanel>
            <PreviewPanel title="Repo Chat">
              <div className="mt-5 space-y-3">
                <div className="border border-ink/12 bg-white p-3 text-ink/70">How does auth work?</div>
                <div className="border border-mint/60 bg-mint/20 p-3 text-ink">OAuth callbacks create sessions, then workspace policies gate repository actions.</div>
              </div>
            </PreviewPanel>
          </div>
        </div>
      </div>
    </section>
  );
}

function PreviewPanel({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("min-h-72 bg-[#f7f8f6] p-6", className)}>
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-ink/55">{title}</p>
      {children}
    </div>
  );
}

function Testimonials() {
  return (
    <section className="relative border-y border-ink/12 bg-[#f7f8f6] px-6 py-28 lg:px-16">
      <div className="absolute inset-0 dot-surface opacity-35" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid border border-ink/14 md:grid-cols-3">
          <div className="flex min-h-72 flex-col justify-center border-b border-ink/14 p-8 md:border-b-0 md:border-r">
            <h2 className="text-5xl font-black leading-none tracking-[-0.055em] text-ink">See what builders are saying</h2>
            <Button variant="secondary" className="mt-8 w-fit">View testimonials</Button>
          </div>
          {testimonials.map(([name, role, quote]) => (
            <figure key={name} className="min-h-72 border-b border-r border-ink/14 p-8 last:border-r-0">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-10 w-10 bg-ink" />
                <div>
                  <p className="font-mono text-sm uppercase tracking-[0.16em] text-ink">{name}</p>
                  <p className="font-mono text-xs text-ink/62">{role}</p>
                </div>
              </div>
              <blockquote className="text-lg leading-7 text-ink/78">{quote}</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="relative bg-[#f7f8f6] px-6 py-28 lg:px-16">
      <div className="absolute inset-0 plus-surface opacity-35" />
      <div className="relative mx-auto max-w-4xl">
        <h2 className="text-center text-5xl font-black tracking-[-0.055em] text-ink">FAQ</h2>
        <Accordion.Root type="single" collapsible className="mt-12 divide-y divide-dashed divide-ink/30">
          {faqs.map(([question, answer], index) => (
            <Accordion.Item key={question} value={`faq-${index}`}>
              <Accordion.Trigger className="group flex w-full items-center justify-between py-6 text-left text-xl font-semibold text-ink">
                {question}
                <ChevronDown className="h-5 w-5 transition group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
              <Accordion.Content className="overflow-hidden pb-6 text-lg leading-7 text-ink/70 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                {answer}
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden dark-grid px-6 py-28 text-center lg:px-16">
      <div className="relative z-10 mx-auto max-w-5xl">
        <h2 className="text-5xl font-black leading-none tracking-[-0.055em] text-limepulse sm:text-7xl">Stop shipping technical debt.</h2>
        <div className="mt-8 flex justify-center">
          <Button variant="secondary" size="lg" asChild><Link href="/sign-in">View pricing</Link></Button>
          <Button size="lg" asChild><Link href="/dashboard">Start now</Link></Button>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-48 opacity-80"><PixelWave /></div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/12 bg-[#eef1ef]">
      <div className="mx-auto grid max-w-[1920px] gap-10 px-6 py-16 lg:grid-cols-[1.1fr_2fr] lg:px-16">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-lg leading-7 text-ink/64">AI Software Architect for Modern Codebases.</p>
          <p className="mt-8 font-mono text-sm uppercase tracking-[0.18em] text-ink">● Operational</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            ["Product", "Enterprise", "Pricing", "Docs", "API"],
            ["Company", "Examples", "Careers", "Blog", "Case studies"],
            ["Resources", "Repo Chat", "Security", "Benchmarks", "State of AI"],
            ["Support", "Contact us", "Privacy", "Terms", "Report bugs"]
          ].map(([title, ...items]) => (
            <div key={title}>
              <h3 className="font-mono text-sm uppercase tracking-[0.18em] text-ink">{title}</h3>
              <ul className="mt-5 space-y-3">
                {items.map((item) => <li key={item}><a href="#" className="font-mono text-sm uppercase tracking-[0.08em] text-ink/65 hover:text-ink">{item}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

function PixelWave() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(135deg,#f7f8f6_25%,transparent_25%),linear-gradient(225deg,#f7f8f6_25%,transparent_25%)] bg-[length:18px_18px] bg-bottom opacity-95" />
    </div>
  );
}
