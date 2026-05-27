import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import LogoutButton from "./LogoutButton";

export const metadata = {
  title: "Admin · Seymen CRM",
  robots: { index: false, follow: false },
};

const NAV = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
      </svg>
    ),
  },
  {
    href: "/admin/leads",
    label: "Müşteriler",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    href: "/admin/appointments",
    label: "Randevular",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen text-slate-900" style={{ background: "#f1f5f9" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-30 border-b border-slate-200/80 shadow-sm"
        style={{
          background: "linear-gradient(135deg, #0a0f1e 0%, #0d1a2e 50%, #150d2e 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/admin" className="flex items-center gap-3 shrink-0">
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-teal-400/20 to-violet-500/20 blur-md" />
              <div className="relative bg-white/10 backdrop-blur-sm rounded-xl px-3 py-1.5 border border-white/15">
                <Image
                  src="/LOGO.png"
                  alt="Seymen Vanlı"
                  width={110}
                  height={40}
                  className="object-contain h-8 w-auto"
                  priority
                />
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-xs font-medium text-white/40 uppercase tracking-widest">
                Admin Panel
              </div>
            </div>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-1">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                {n.icon}
                <span className="hidden md:inline">{n.label}</span>
              </Link>
            ))}

            <div className="w-px h-5 bg-white/10 mx-2 hidden md:block" />

            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-white/40 hover:text-white/70 hover:bg-white/10 transition-all duration-200"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span className="hidden sm:inline text-xs">Siteye Git</span>
            </Link>

            <LogoutButton />
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
