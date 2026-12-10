"use client";

import { useState } from "react";
import Link from "next/link";
import type { Ticket, TicketStatus } from "@/lib/tickets";
import { triageScore } from "@/lib/tickets";

const STATUS_FILTERS: { value: TicketStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "in_progress", label: "In progress" },
  { value: "waiting_on_customer", label: "Waiting on customer" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

export default function TicketTable({ tickets }: { tickets: Ticket[] }) {
  const [status, setStatus] = useState<TicketStatus | "all">("all");
  const [query, setQuery] = useState("");

  const visible = tickets.filter((t) => {
    if (status !== "all" && t.status !== status) return false;
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      t.id.toLowerCase().includes(q) ||
      t.customer.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  });

  return (
    <section aria-label="Tickets">
      <div className="controls">
        <div className="filters" role="group" aria-label="Filter by status">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              className={status === f.value ? "chip active" : "chip"}
              onClick={() => setStatus(f.value)}
              aria-pressed={status === f.value}
            >
              {f.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="search"
          placeholder="Search id, customer, subject or category…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search tickets"
        />
      </div>

      <p className="count">
        Showing {visible.length} of {tickets.length} tickets (sorted by triage
        score, highest first)
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Subject</th>
              <th>Customer</th>
              <th>Priority</th>
              <th>Status</th>
              <th>SLA</th>
              <th>Triage</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((t) => (
              <tr key={t.id}>
                <td>
                  <Link href={`/tickets/${t.id}`}>{t.id}</Link>
                </td>
                <td>{t.subject}</td>
                <td>{t.customer}</td>
                <td>
                  <span className={`badge priority-${t.priority}`}>
                    {t.priority}
                  </span>
                </td>
                <td>{t.status.replaceAll("_", " ")}</td>
                <td>
                  {t.sla_breached ? (
                    <span className="badge sla-breached">breached</span>
                  ) : (
                    <span className="badge sla-ok">
                      {t.sla_hours}h · ok
                    </span>
                  )}
                </td>
                <td>{triageScore(t)}</td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr>
                <td colSpan={7}>No tickets match the current filter.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
