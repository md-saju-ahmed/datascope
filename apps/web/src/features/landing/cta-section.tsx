import type { CurrentUser } from '@datascope/contracts';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function CtaSection({ user }: { user: CurrentUser | null }) {
  return (
    <section className="bg-white py-20 dark:bg-surface">
      <div className="mx-auto max-w-[1280px] px-6">
        <div
          className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl border border-[#0f766e]/30 p-10 text-white shadow-lg md:flex-row md:p-14"
          style={{
            background:
              'radial-gradient(circle at 85% 20%, rgba(15, 118, 110, 0.3) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(17, 94, 89, 0.35) 0%, transparent 50%), linear-gradient(135deg, #042f2e 0%, #064e43 50%, #031e1d 100%)',
          }}
        >
          {/* Ambient Luminous Glow Orbs */}
          <div
            className="pointer-events-none absolute -top-20 -right-20 z-0 h-80 w-80 rounded-full bg-[#0f766e]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-1/4 z-0 h-96 w-96 rounded-full bg-teal-600/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-12 z-0 h-64 w-64 rounded-full bg-[#115e59]/20 blur-2xl"
            aria-hidden="true"
          />

          {/* Flowing Technical Topographic Contour Lines */}
          <div
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-25"
            aria-hidden="true"
          >
            <svg
              className="h-full w-full object-cover"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              viewBox="0 0 1100 400"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M-100 320 C180 180, 420 380, 720 220 C960 90, 1080 160, 1250 110"
                stroke="#2dd4bf"
                strokeDasharray="6 6"
                strokeWidth="1.5"
              />
              <path
                d="M-80 370 C200 230, 450 410, 750 260 C980 140, 1100 200, 1260 160"
                stroke="#5eead4"
                strokeOpacity="0.7"
                strokeWidth="1.2"
              />
              <path
                d="M-100 270 C160 130, 390 320, 680 170 C920 50, 1050 120, 1220 70"
                stroke="#99f6e4"
                strokeWidth="1"
              />
              <path
                d="M-50 420 C230 290, 480 440, 780 300 C1010 190, 1120 240, 1270 210"
                stroke="#14b8a6"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />
              <circle cx="720" cy="220" fill="#2dd4bf" opacity="0.8" r="3" />
              <circle cx="420" cy="380" fill="#2dd4bf" opacity="0.6" r="2.5" />
              <circle cx="960" cy="90" fill="#2dd4bf" opacity="0.7" r="3" />
            </svg>
          </div>

          {/* Subtle Technical Grid Overlay */}
          <div
            className="pointer-events-none absolute inset-0 z-0 opacity-[0.05]"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(to right, #99f6e4 1px, transparent 1px), linear-gradient(to bottom, #99f6e4 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          {/* Content Left */}
          <div className="relative z-10 max-w-xl space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2dd4bf]/30 bg-[#0f766e]/30 px-3 py-1 text-xs font-medium tracking-wide text-teal-200">
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2dd4bf]"
                aria-hidden="true"
              />
              Role-Based Enterprise Access
            </div>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              Ready to discover enterprise datasets?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Sign in to explore 100,000+ indexed records, build compound
              queries, and share authorized views with your team.
            </p>
          </div>

          {/* Action CTA Right */}
          <div className="relative z-10 shrink-0">
            <Link
              href={user ? '/dashboard' : '/login'}
              className="group inline-flex items-center justify-center rounded-xl bg-white px-7 py-3.5 text-[15px] font-semibold text-[#0f766e] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-teal-50 hover:shadow-md"
            >
              <span>{user ? 'Open Workspace' : 'Get Started'}</span>
              <ArrowRight
                size={16}
                className="ml-2 text-[#0f766e] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
