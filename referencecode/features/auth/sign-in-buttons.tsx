"use client";

import { useState } from "react";
import { createAuthClient } from "better-auth/react";
import { Github, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const authClient = createAuthClient();

export function SignInButtons() {
  const [provider, setProvider] = useState<"github" | "google" | null>(null);

  async function signIn(nextProvider: "github" | "google") {
    setProvider(nextProvider);
    await authClient.signIn.social({
      provider: nextProvider,
      callbackURL: "/dashboard"
    });
    setProvider(null);
  }

  return (
    <div className="mt-8 space-y-3">
      <Button className="w-full" type="button" onClick={() => signIn("github")} disabled={provider !== null}>
        {provider === "github" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Github className="h-5 w-5" />}
        Continue with GitHub
      </Button>
      <Button className="w-full" variant="secondary" type="button" onClick={() => signIn("google")} disabled={provider !== null}>
        {provider === "google" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Mail className="h-5 w-5" />}
        Continue with Google
      </Button>
    </div>
  );
}
