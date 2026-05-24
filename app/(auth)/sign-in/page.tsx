import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Logo } from "@/components/logo";
import { SignInButtons } from "@/features/auth/sign-in-buttons";

export default function SignInPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-void text-ink">
      <div className="absolute inset-0 grid-surface opacity-35" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-xl border border-white/10 bg-white/[0.045] p-7 shadow-2xl backdrop-blur-xl">
          <Logo />
          <div className="mt-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint/20 bg-mint/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mint">
              <Sparkles className="h-3.5 w-3.5" />
              Secure workspace
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white">Sign in to ExplainMyCode AI</h1>
            <p className="mt-3 text-sm leading-6 text-ink/58">
              Connect your identity provider to import repositories, share analyses, and chat with repo context.
            </p>
          </div>
          <SignInButtons />
          <p className="mt-8 text-center text-sm text-ink/50">
            Want the demo workspace?{" "}
            <Link href="/dashboard" className="text-cyan hover:text-mint">
              Open dashboard
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
