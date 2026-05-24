import Anthropic from "@anthropic-ai/sdk";
import Groq from "groq-sdk";

export type AiProvider = "openai" | "claude" | "groq" | "mock";

export type AiCompletionInput = {
  provider?: AiProvider;
  system: string;
  prompt: string;
  temperature?: number;
};

export async function completeWithAi({
  provider = "mock",
  system,
  prompt,
  temperature = 0.2
}: AiCompletionInput) {
  if (provider === "openai" && process.env.OPENAI_API_KEY) {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        temperature,
        messages: [
          { role: "system", content: system },
          { role: "user", content: prompt }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI request failed with ${response.status}`);
    }

    const result = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    return result.choices?.[0]?.message?.content ?? "";
  }

  if (provider === "claude" && process.env.ANTHROPIC_API_KEY) {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const result = await client.messages.create({
      model: "claude-3-5-sonnet-latest",
      max_tokens: 1200,
      temperature,
      system,
      messages: [{ role: "user", content: prompt }]
    });

    return result.content
      .map((block) => ("text" in block ? block.text : ""))
      .filter(Boolean)
      .join("\n");
  }

  if (provider === "groq" && process.env.GROQ_API_KEY) {
    const client = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const result = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt }
      ]
    });

    return result.choices[0]?.message.content ?? "";
  }

  return mockCompletion(prompt);
}

function mockCompletion(prompt: string) {
  const lowerPrompt = prompt.toLowerCase();

  if (lowerPrompt.includes("auth")) {
    return "Authentication enters through Better Auth OAuth callbacks, stores normalized users/accounts/sessions in Postgres through Prisma, and protects repository actions with workspace membership checks. The main improvement is to centralize authorization into one policy helper so GitHub import, analysis reads, and chat actions cannot drift.";
  }

  if (lowerPrompt.includes("optimize") || lowerPrompt.includes("improve")) {
    return "Prioritize three improvements: isolate chart widgets into client-only islands, move repeated API guards into server policies, and run repo indexing in a queue-backed worker. That lowers bundle cost, reduces security drift, and makes large repositories analyzable without blocking requests.";
  }

  if (lowerPrompt.includes("api")) {
    return "API logic is concentrated in App Router route handlers and server actions. Route handlers own external integrations such as GitHub import, ZIP upload, and AI chat, while server actions are reserved for product workflows that mutate repository analysis state.";
  }

  return "ExplainMyCode builds a graph of files, APIs, data models, auth boundaries, and AI-generated code patterns. It then turns that graph into production readiness scores, issue cards, refactor plans, and a repo-aware assistant answer grounded in the project context.";
}
