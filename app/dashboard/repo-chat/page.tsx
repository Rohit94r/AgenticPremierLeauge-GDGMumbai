import { MessageSquareText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DashboardHeader } from "@/features/dashboard/dashboard-primitives";
import { RepoChatClient } from "@/features/dashboard/repo-chat-client";

export default function RepoChatPage() {
  return (
    <>
      <DashboardHeader
        eyebrow="Repo chat"
        title="Ask the AI architect anything"
        description="Query repository context across files, architecture, APIs, auth, database, dependencies, and technical debt."
        action={
          <Badge className="border-mint/30 bg-mint/8 text-mint">
            <MessageSquareText className="h-3.5 w-3.5" />
            Context aware
          </Badge>
        }
      />
      <RepoChatClient />
    </>
  );
}
