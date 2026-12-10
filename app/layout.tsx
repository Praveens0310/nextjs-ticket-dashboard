import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ticket Dashboard — Next.js Ticket Dashboard",
  description:
    "Support ticket dashboard built with Next.js App Router: triage stats, status filtering, ticket detail pages and a JSON API route, over synthetic seed tickets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              Ticket Dashboard
            </Link>
            <nav className="nav">
              <Link href="/">Dashboard</Link>
              <Link href="/api/tickets">API: /api/tickets</Link>
              <a
                href="https://github.com/Praveens0310/nodejs-ticket-api"
                target="_blank"
                rel="noreferrer"
              >
                Ticket API (Node.js)
              </a>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container">
            Built with Next.js (App Router, TypeScript) by Praveen Saxena.
            Ticket data is synthetic seed data from the Node.js Ticket API
            project — no real customer data.
          </div>
        </footer>
      </body>
    </html>
  );
}
