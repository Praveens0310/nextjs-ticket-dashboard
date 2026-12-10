import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTicketIds, getTicketById, triageScore } from "@/lib/tickets";

// Static export: pre-render one detail page per seed ticket.
export function generateStaticParams() {
  return getAllTicketIds().map((id) => ({ id }));
}

export default async function TicketDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ticket = getTicketById(id);
  if (!ticket) notFound();

  return (
    <section className="detail">
      <p>
        <Link href="/">← Back to dashboard</Link>
      </p>
      <h1>
        {ticket.id} — {ticket.subject}
      </h1>
      <dl className="detail-grid">
        <dt>Customer</dt>
        <dd>{ticket.customer}</dd>
        <dt>Channel</dt>
        <dd>{ticket.channel}</dd>
        <dt>Category</dt>
        <dd>{ticket.category}</dd>
        <dt>Priority</dt>
        <dd>
          <span className={`badge priority-${ticket.priority}`}>
            {ticket.priority}
          </span>
        </dd>
        <dt>Status</dt>
        <dd>{ticket.status.replaceAll("_", " ")}</dd>
        <dt>Assignee</dt>
        <dd>{ticket.assignee}</dd>
        <dt>Created</dt>
        <dd>{new Date(ticket.created_at).toUTCString()}</dd>
        <dt>First response</dt>
        <dd>{ticket.first_response_minutes} minutes</dd>
        <dt>SLA</dt>
        <dd>
          {ticket.sla_hours} hours —{" "}
          {ticket.sla_breached ? "breached" : "within SLA"}
        </dd>
        <dt>Triage score</dt>
        <dd>{triageScore(ticket)}</dd>
      </dl>
      <h2>Description</h2>
      <p>{ticket.description}</p>
      <p className="note">
        Synthetic seed ticket — demo data from the Node.js Ticket API project.
      </p>
    </section>
  );
}
