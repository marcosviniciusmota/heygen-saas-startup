import { redirect } from "next/navigation";
import { Film, LogOut, Plus, Sparkles } from "lucide-react";
import { logout } from "@/app/auth/actions";
import { createClient } from "@/lib/supabase/server";

type Props = { searchParams: Promise<{ message?: string }> };

export default async function DashboardPage({ searchParams }: Props) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect("/login");
  const { message } = await searchParams;
  const email = typeof data.claims.email === "string" ? data.claims.email : "your account";

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b bg-white"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"><div className="flex items-center gap-2 font-bold"><span className="grid size-8 place-items-center rounded-lg bg-indigo-600 text-white"><Sparkles className="size-4" /></span>Frameflow</div><form action={logout}><button className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"><LogOut className="size-4" />Sign out</button></form></div></header>
      <div className="mx-auto max-w-6xl px-6 py-12">{message ? <p className="mb-6 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">{message}</p> : null}<p className="text-sm font-medium text-indigo-600">Signed in as {email}</p><div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h1 className="text-3xl font-semibold tracking-tight">Your creative workspace</h1><p className="mt-2 text-slate-600">Start a project and bring your next story to life.</p></div><button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-500"><Plus className="size-4" />New video</button></div><section className="mt-10 grid min-h-80 place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><div><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-600"><Film className="size-6" /></span><h2 className="mt-5 text-lg font-semibold">Your first project is waiting</h2><p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">Create a video project to begin shaping scripts, scenes, and brand-ready content.</p></div></section></div>
    </main>
  );
}
