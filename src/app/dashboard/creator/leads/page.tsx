import { CREATOR_LEAD_LOG } from "@/lib/data/creators";
import { Eye } from "lucide-react";

export default function CreatorLeadsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-hairline pb-5">
        <div className="flex items-center gap-2 text-accent">
          <Eye className="h-4 w-4" strokeWidth={1.5} />
          <span className="telemetry text-[11px] uppercase">
            CONTACT UNLOCK LEDGER
          </span>
        </div>
        <h1 className="mt-1 font-display text-2xl font-bold text-ink-primary">
          Lead Log — Who Unlocked Me
        </h1>
        <p className="mt-1 text-xs text-ink-secondary">
          Every time a subscribed client spends a credit to reveal your direct
          WhatsApp, phone, or email, it is logged here.
        </p>
      </div>

      <div className="overflow-x-auto border border-hairline bg-surface">
        <table className="w-full min-w-[540px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-hairline bg-canvas/60">
              <th className="telemetry p-3.5 text-[10px] uppercase text-ink-secondary">
                LEAD CITY
              </th>
              <th className="telemetry p-3.5 text-[10px] uppercase text-ink-secondary">
                CLIENT TYPE
              </th>
              <th className="telemetry p-3.5 text-[10px] uppercase text-ink-secondary">
                TRACK
              </th>
              <th className="telemetry p-3.5 text-[10px] uppercase text-ink-secondary">
                ACTION
              </th>
              <th className="telemetry p-3.5 text-[10px] uppercase text-ink-secondary">
                DATE &amp; TIME
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {CREATOR_LEAD_LOG.map((lead) => (
              <tr key={lead.id} className="hover:bg-elevated/40">
                <td className="p-3.5 font-medium text-ink-primary">
                  {lead.clientCity}
                </td>
                <td className="p-3.5 text-ink-secondary">{lead.clientType}</td>
                <td className="p-3.5">
                  <span className="telemetry border border-hairline bg-canvas px-2 py-0.5 text-[10px] uppercase text-accent">
                    {lead.track}
                  </span>
                </td>
                <td className="p-3.5 text-ink-primary">{lead.action}</td>
                <td className="telemetry p-3.5 text-[11px] text-ink-secondary">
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
