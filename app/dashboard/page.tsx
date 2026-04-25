


"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";
import { useUserStore } from "../store/userStore";

type Task = {
  id: string;
  title: string;
  user_id: string;
  created_at: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const { user, clearUser } = useUserStore();

  const [mounted, setMounted] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (user) {
      void loadTasks();
    } else {
      setLoading(false);
    }
  }, [mounted, user]);

  async function getAuthHeaders() {
    const session = await supabase.auth.getSession();
    const token = user?.accessToken || session.data.session?.access_token || "";

    if (!token) return null;

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  }

  async function loadTasks() {
    setLoading(true);

    try {
      const headers = await getAuthHeaders();
      if (!headers) {
        setLoading(false);
        return;
      }

      const res = await fetch("/api/tasks", {
        method: "GET",
        headers,
        cache: "no-store",
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Could not load tasks");
      }

      setTasks(json.tasks ?? []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function addTask() {
    if (!title.trim()) return;

    try {
      const headers = await getAuthHeaders();
      if (!headers) return;

      const res = await fetch("/api/tasks", {
        method: "POST",
        headers,
        body: JSON.stringify({ title: title.trim() }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Could not create task");
      }

      setTasks((prev) => [json.task, ...prev]);
      setTitle("");
    } catch (error) {
      console.error(error);
      alert("Task create failed");
    }
  }

  function openEdit(task: Task) {
    setEditingTask(task);
    setEditTitle(task.title);
  }

  async function saveEdit() {
    if (!editingTask || !editTitle.trim()) return;

    const taskId = editingTask.id;

    try {
      const headers = await getAuthHeaders();
      if (!headers) return;

      const res = await fetch(`/api/tasks/${taskId}`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ title: editTitle.trim() }),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Could not update task");
      }

      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? json.task : task))
      );

      setEditingTask(null);
      setEditTitle("");
    } catch (error) {
      console.error(error);
      alert("Task update failed");
    }
  }

  async function deleteTask(id: string) {
    const previous = tasks;
    setTasks((prev) => prev.filter((task) => task.id !== id));

    try {
      const headers = await getAuthHeaders();
      if (!headers) return;

      const res = await fetch(`/api/tasks/${id}`, {
        method: "DELETE",
        headers,
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Could not delete task");
      }
    } catch (error) {
      console.error(error);
      setTasks(previous);
      alert("Task delete failed");
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    clearUser();
    router.push("/");
  }

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        Loading...
      </div>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_40%),linear-gradient(to_bottom,_#020617,_#000)] px-6 py-10 text-white">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center">
          <div className="grid gap-10 lg:grid-cols-2">
            <section>
              <p className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-sky-300">
                TaskMatrix Dashboard
              </p>
              <h1 className="max-w-xl text-5xl font-bold leading-tight">
                Please login first to see your dashboard.
              </h1>
              <p className="mt-4 max-w-xl text-white/70">
                You can go to the login page or create a new account. After
                login, your tasks will show here.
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
                  href="/"
                  className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
                >
                  Home
                </Link>
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-sm text-white/60">Protected CRUD</p>
                  <p className="mt-2 text-lg font-semibold">GET / POST / PUT / DELETE</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-sm text-white/60">Ownership</p>
                  <p className="mt-2 text-lg font-semibold">JWT + user_id check</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-sm text-white/60">Frontend</p>
                  <p className="mt-2 text-lg font-semibold">Instant React state updates</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
                  <p className="text-sm text-white/60">Monetization</p>
                  <p className="mt-2 text-lg font-semibold">Stripe checkout</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),_transparent_35%),linear-gradient(to_bottom,_#020617,_#000)] px-6 py-6 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">
              TaskMatrix
            </p>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-sm text-white/60">{user.email}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/api/checkout"
              className="rounded-xl bg-emerald-500 px-4 py-2 font-medium text-white transition hover:bg-emerald-400"
            >
              Upgrade to Pro
            </a>

            <button
              onClick={logout}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-medium text-white transition hover:bg-white/10"
            >
              Logout
            </button>
          </div>
        </header>

        <section className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-white/60">Total Tasks</p>
            <p className="mt-2 text-4xl font-bold">{tasks.length}</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-white/60">Quick Actions</p>
            <p className="mt-2 text-lg font-semibold">Add, edit, delete instantly</p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm text-white/60">Payment</p>
            <p className="mt-2 text-lg font-semibold">Stripe test mode ready</p>
          </div>
        </section>

        <section className="mb-6 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="flex flex-col gap-3 md:flex-row">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Write a new task..."
              className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none placeholder:text-white/35"
            />
            <button
              onClick={addTask}
              className="rounded-xl bg-sky-500 px-5 py-3 font-medium text-white transition hover:bg-sky-400"
            >
              Add Task
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Tasks</h2>
            <button
              onClick={loadTasks}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-white/60">Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p className="text-white/60">No tasks yet. Add your first one above.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {tasks.map((task) => (
                <article
                  key={task.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/80 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold">{task.title}</h3>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
                      Task
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-white/45">
                    {new Date(task.created_at).toLocaleString()}
                  </p>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => openEdit(task)}
                      className="rounded-xl bg-amber-400 px-4 py-2 text-sm font-medium text-black transition hover:bg-amber-300"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-400"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {editingTask ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-2xl">
            <h3 className="text-xl font-semibold">Edit Task</h3>
            <p className="mt-1 text-sm text-white/50">
              Update the title and save changes.
            </p>

            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="mt-5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/35"
              placeholder="Task title"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => {
                  setEditingTask(null);
                  setEditTitle("");
                }}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-medium text-white transition hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={saveEdit}
                className="rounded-xl bg-sky-500 px-4 py-2 font-medium text-white transition hover:bg-sky-400"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}