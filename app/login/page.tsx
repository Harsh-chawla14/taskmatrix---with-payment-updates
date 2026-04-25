



import Link from "next/link";
import AuthForm from "../components/AuthForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm text-sky-300 hover:text-white">
          ← Back home
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
          <section>
            <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-300">
              Login
            </p>
            <h1 className="mt-5 max-w-xl text-5xl font-bold leading-tight">
              Login and jump directly into your dashboard.
            </h1>
            <p className="mt-4 max-w-xl text-white/70">
              Use the same account you created earlier. Once the session is
              active, tasks will load from Supabase.
            </p>
          </section>

          <AuthForm mode="login" />
        </div>
      </div>
    </main>
  );
}