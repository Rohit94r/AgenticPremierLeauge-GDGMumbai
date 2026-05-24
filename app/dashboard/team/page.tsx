import { MailPlus, Shield, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DashboardHeader, MetricTile } from "@/features/dashboard/dashboard-primitives";

const members = [
  ["Rohit Jadhav", "Owner", "rohit@example.com"],
  ["Avery Chen", "Admin", "avery@example.com"],
  ["Sam Rivera", "Member", "sam@example.com"],
  ["Noor Khan", "Viewer", "noor@example.com"]
];

export default function TeamPage() {
  return (
    <>
      <DashboardHeader
        eyebrow="Team"
        title="Workspace collaboration"
        description="Invite engineers, share projects, and keep architecture decisions visible across the team."
      />

      <div className="grid gap-5 md:grid-cols-3">
        <MetricTile label="Members" value="4" detail="Active collaborators in the workspace." icon={UsersRound} tone="mint" />
        <MetricTile label="Roles" value="4" detail="Owner, admin, member, and viewer roles are modeled." icon={Shield} />
        <MetricTile label="Invites" value="2" detail="Pending invitations with expiry tokens." icon={MailPlus} tone="violet" />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.045]">
          {members.map(([name, role, email]) => (
            <div key={email} className="grid gap-3 border-b border-white/10 p-5 last:border-b-0 sm:grid-cols-[1fr_120px_1fr]">
              <p className="font-medium text-white">{name}</p>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-mint">{role}</p>
              <p className="text-sm text-ink/52">{email}</p>
            </div>
          ))}
        </div>
        <form className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">Invite member</p>
          <div className="mt-5 space-y-3">
            <Input placeholder="teammate@company.com" type="email" />
            <Input placeholder="Role: Member" />
            <Button className="w-full" type="button">
              Send invite
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
