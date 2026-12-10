import { getTicketStats, sortByTriage, tickets } from "@/lib/tickets";
import TicketTable from "@/components/TicketTable";

export default function Home() {
  const stats = getTicketStats();
  const sorted = sortByTriage(tickets);

  return (
    <>
      <section className="intro">
        <h1>Support Ticket Dashboard</h1>
        <p>
          A Next.js (App Router, TypeScript) rebuild of the ticket dashboard
          for Praveen&apos;s Node.js Ticket API. Tickets are the project&apos;s
          12 synthetic seed tickets, ranked by a triage score (priority,
          SLA breach, status). Data is also available as JSON at{" "}
          <a href="/api/tickets">/api/tickets</a>.
        </p>
        <p className="note">
          Demo data only — all customers, subjects and assignees are
          synthetic.
        </p>
      </section>

      <section className="stats" aria-label="Ticket statistics">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total tickets</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.open}</span>
          <span className="stat-label">Open</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.inProgress}</span>
          <span className="stat-label">In progress</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.waitingOnCustomer}</span>
          <span className="stat-label">Waiting on customer</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.resolved + stats.closed}</span>
          <span className="stat-label">Resolved / closed</span>
        </div>
        <div className="stat-card alert">
          <span className="stat-value">{stats.slaBreached}</span>
          <span className="stat-label">SLA breached</span>
        </div>
        <div className="stat-card alert">
          <span className="stat-value">{stats.criticalOpen}</span>
          <span className="stat-label">Critical &amp; unresolved</span>
        </div>
      </section>

      <TicketTable tickets={sorted} />
    </>
  );
}
