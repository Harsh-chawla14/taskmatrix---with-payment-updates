



import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/5 p-8 text-center shadow-2xl backdrop-blur">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">
          Payment Success
        </p>
        <h1 className="mt-4 text-4xl font-bold">Your payment was successful</h1>
        <p className="mt-4 text-white/70">
          Stripe test checkout completed and the user was redirected here.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-xl bg-sky-500 px-6 py-3 font-medium text-white transition hover:bg-sky-400"
          >
            Go to Dashboard
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}