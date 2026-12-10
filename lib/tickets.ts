import seedTickets from "./tickets.json";

// ---------------------------------------------------------------------------
// Data layer for the Next.js Ticket Dashboard.
//
// The 12 tickets below are the SYNTHETIC seed tickets from Praveen's
// Node.js Ticket API project (github.com/Praveens0310/nodejs-ticket-api).
// They are demo data only: fictional customers, fictional subjects, and
// they are labelled synthetic in the UI. No real customer data is used.
// ---------------------------------------------------------------------------

export type TicketStatus =
  | "open"
  | "in_progress"
  | "waiting_on_customer"
  | "resolved"
  | "closed";

export type TicketPriority = "low" | "medium" | "high" | "critical";

export interface Ticket {
  id: string;
  customer: string;
  channel: "email" | "chat" | "phone" | "portal";
  category: string;
  subject: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  created_at: string;
  first_response_minutes: number;
  sla_hours: number;
  sla_breached: boolean;
  assignee: string;
}

export const tickets: Ticket[] = seedTickets as Ticket[];

export function getTicketById(id: string): Ticket | undefined {
  return tickets.find((t) => t.id === id);
}

export function getAllTicketIds(): string[] {
  return tickets.map((t) => t.id);
}

export interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  waitingOnCustomer: number;
  resolved: number;
  closed: number;
  slaBreached: number;
  criticalOpen: number;
}

export function getTicketStats(list: Ticket[] = tickets): TicketStats {
  return {
    total: list.length,
    open: list.filter((t) => t.status === "open").length,
    inProgress: list.filter((t) => t.status === "in_progress").length,
    waitingOnCustomer: list.filter((t) => t.status === "waiting_on_customer")
      .length,
    resolved: list.filter((t) => t.status === "resolved").length,
    closed: list.filter((t) => t.status === "closed").length,
    slaBreached: list.filter((t) => t.sla_breached).length,
    criticalOpen: list.filter(
      (t) => t.priority === "critical" && t.status !== "resolved" && t.status !== "closed",
    ).length,
  };
}

// Triage score, mirroring the scoring idea in the Node.js Ticket API:
// higher priority + SLA breach + still open = needs attention first.
export function triageScore(t: Ticket): number {
  const priorityWeight: Record<TicketPriority, number> = {
    low: 1,
    medium: 2,
    high: 3,
    critical: 4,
  };
  let score = priorityWeight[t.priority] * 10;
  if (t.sla_breached) score += 25;
  if (t.status === "open") score += 5;
  if (t.status === "waiting_on_customer") score -= 5;
  return score;
}

export function sortByTriage(list: Ticket[]): Ticket[] {
  return [...list].sort((a, b) => triageScore(b) - triageScore(a));
}
