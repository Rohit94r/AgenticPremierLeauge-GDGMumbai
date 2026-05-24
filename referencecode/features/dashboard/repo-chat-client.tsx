"use client";

import { FormEvent, useMemo, useState, useTransition } from "react";
import { Bot, Send, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const starterMessages: Message[] = [
  {
    role: "assistant",
    content:
      "Ask me about auth flow, API ownership, database schema, rendering bottlenecks, security risk, or where to start refactoring."
  }
];

const prompts = ["How auth works?", "Where is API logic?", "How to optimize this?", "Generate onboarding README"];

export function RepoChatClient() {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();

  const canSend = useMemo(() => input.trim().length > 0 && !isPending, [input, isPending]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = input.trim();
    if (!message) {
      return;
    }

    setInput("");
    setMessages((current) => [...current, { role: "user", content: message }]);

    startTransition(async () => {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, provider: "mock" })
      });
      const data = (await response.json()) as { answer?: string };
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.answer ?? "I could not generate an answer for that repository question."
        }
      ]);
    });
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="flex min-h-[680px] flex-col rounded-lg border border-white/10 bg-white/[0.045]">
        <div className="border-b border-white/10 p-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-mint">Repo assistant</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Ask questions across the indexed codebase.</h2>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((message, index) => (
            <div key={`${message.role}-${index}`} className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-void">
                {message.role === "assistant" ? (
                  <Bot className="h-4 w-4 text-mint" />
                ) : (
                  <UserRound className="h-4 w-4 text-cyan" />
                )}
              </span>
              <div className="rounded-lg border border-white/10 bg-void/72 p-4 text-sm leading-7 text-ink/72">
                {message.content}
              </div>
            </div>
          ))}
          {isPending ? <div className="font-mono text-xs uppercase tracking-[0.16em] text-cyan">Thinking across graph...</div> : null}
        </div>
        <form onSubmit={submit} className="border-t border-white/10 p-4">
          <Textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask how auth works, where API logic lives, or what to refactor first..."
          />
          <div className="mt-3 flex justify-end">
            <Button type="submit" disabled={!canSend}>
              Send
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
      <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Fast prompts</p>
        <div className="mt-5 space-y-3">
          {prompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setInput(prompt)}
              className="w-full rounded-md border border-white/10 bg-void/70 px-4 py-3 text-left text-sm text-ink/68 transition hover:border-cyan/35 hover:text-white"
            >
              {prompt}
            </button>
          ))}
        </div>
        <div className="mt-8 rounded-md border border-mint/20 bg-mint/8 p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mint">Context loaded</p>
          <p className="mt-3 text-sm leading-6 text-ink/62">
            1,248 files, 7 architecture nodes, 4 critical debt candidates, and 3 refactor paths.
          </p>
        </div>
      </div>
    </div>
  );
}
