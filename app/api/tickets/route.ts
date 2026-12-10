import { NextResponse } from "next/server";
import { tickets } from "@/lib/tickets";

// Statically rendered Route Handler: the ticket list is fixed seed data,
// so this endpoint can be pre-rendered at build time (and therefore also
// works in the static export served on GitHub Pages).
export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    count: tickets.length,
    source: "synthetic seed data from nodejs-ticket-api",
    tickets,
  });
}
