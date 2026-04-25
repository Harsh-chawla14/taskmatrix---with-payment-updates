


import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_40%),linear-gradient(to_bottom,_#020617,_#000)] px-6 py-10 text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          
          {/* LEFT SIDE */}
          <section>
            <p className="inline-flex rounded-full border border-sky-400/20 bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300">
              TaskMatrix
            </p>

            <h1 className="mt-6 max-w-2xl text-5xl font-bold leading-tight">
              Organize your work, stay productive, and keep everything in one place.
            </h1>

            <p className="mt-4 max-w-xl text-white/70">
              A simple task manager where you can create, update and manage your daily work easily.
              Built with authentication and secure data handling.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/login"
                className="rounded-xl bg-sky-500 px-6 py-3 font-medium text-white transition hover:bg-sky-400"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
              >
                Register
              </Link>

              <Link
                href="/dashboard"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
              >
                Dashboard
              </Link>

              <a
                href="/api/checkout"
                className="rounded-xl bg-emerald-500 px-6 py-3 font-medium text-white transition hover:bg-emerald-400"
              >
                Go Pro
              </a>
            </div>
          </section>

          {/* RIGHT SIDE (UPDATED CONTENT) */}
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
            <div className="grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-sm text-white/55">Easy to Use</p>
                <p className="mt-2 text-lg font-semibold">
                  Clean and simple interface for managing tasks
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-sm text-white/55">Real-time Updates</p>
                <p className="mt-2 text-lg font-semibold">
                  Changes reflect instantly without reloading
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-sm text-white/55">Secure Data</p>
                <p className="mt-2 text-lg font-semibold">
                  Your tasks are private and linked to your account
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-sm text-white/55">Upgrade Option</p>
                <p className="mt-2 text-lg font-semibold">
                  Test payment feature with Stripe integration
                </p>
              </div>

            </div>
          </section>

        </div>
      </div>
    </main>
  );
}