



"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import { useUserStore } from "../store/userStore";

type AuthFormProps = {
  mode: "login" | "register";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result =
        mode === "login"
          ? await supabase.auth.signInWithPassword({ email, password })
          : await supabase.auth.signUp({ email, password });

      if (result.error) {
        setError(result.error.message);
        return;
      }

      const user = result.data.user;
      if (!user) {
        setError("No user returned from authentication.");
        return;
      }

      const sessionToken =
        result.data.session?.access_token ||
        (await supabase.auth.getSession()).data.session?.access_token ||
        "";

      setUser({
        email: user.email ?? email,
        id: user.id,
        accessToken: sessionToken,
      });

      router.push("/dashboard");
    } catch (err) {
      setError("Something went wrong.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur"
    >
      <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
        {mode === "login" ? "Welcome back" : "Create your account"}
      </p>

      <h2 className="mt-3 text-3xl font-bold text-white">
        {mode === "login" ? "Login to TaskMatrix" : "Register for TaskMatrix"}
      </h2>

      <div className="mt-6 space-y-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none placeholder:text-white/35"
        />

        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none placeholder:text-white/35"
        />

        {error ? <p className="text-sm text-rose-400">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-sky-500 px-4 py-3 font-medium text-white transition hover:bg-sky-400 disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Login"
            : "Register"}
        </button>
      </div>

      <div className="mt-4 text-sm text-white/60">
        {mode === "login" ? (
          <>
            New here?{" "}
            <Link href="/register" className="text-sky-300 hover:text-white">
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/login" className="text-sky-300 hover:text-white">
              Login instead
            </Link>
          </>
        )}
      </div>
    </form>
  );
}