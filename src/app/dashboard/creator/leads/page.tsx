import { CREATOR_LEAD_LOG } from "@/lib/data/creators";
import { Eye } from "lucide-react";

export default function CreatorLeadsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-warm-border pb-5">
        <div className="flex items-center gap-2 text-accent">
          <Eye className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Contact Unlocks
          </span>
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
          Lead Log — Who Unlocked Me
        </h1>
        <p className="mt-1 text-sm text-ink-secondary">
          See every client or producer who unlocked your direct contact details.
        </p>
      </div>

      <div className="card-elevated overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-warm-border bg-stone/50">
              <th className="p-3.5 font-bold text-ink-secondary">City</th>
              <th className="p-3.5 font-bold text-ink-secondary">Client Type</th>
              <th className="p-3.5 font-bold text-ink-secondary">Portfolio</th>
              <th className="p-3.5 font-bold text-ink-secondary">Action</th>
              <th className="p-3.5 font-bold text-ink-secondary">When</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-warm-border">
            {CREATOR_LEAD_LOG.map((lead) => (
              <tr key={lead.id} className="hover:bg-canvas/70">
                <td className="p-3.5 font-semibold text-ink-primary">
                  {lead.clientCity}
                </td>
                <td className="p-3.5 text-ink-secondary">{lead.clientType}</td>
                <td className="p-3.5">
                  <span className="rounded-full border border-warm-border bg-canvas px-2.5 py-0.5 text-[11px] font-semibold capitalize text-accent">
                    {lead.track}
                  </span>
                </td>
                <td className="p-3.5 text-ink-primary">{lead.action}</td>
                <td className="p-3.5 text-ink-secondary">
                  {lead.date} · {lead.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
