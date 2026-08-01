"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function destination(path: string, type: "error" | "message", message: string) {
  const params = new URLSearchParams({ [type]: message });
  return `${path}?${params.toString()}`;
}

async function requestOrigin() {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "localhost:3000";
  const protocol = headerStore.get("x-forwarded-proto") ?? "http";
  return `${protocol}://${host}`;
}

export async function login(formData: FormData) {
  const email = value(formData, "email");
  const password = value(formData, "password");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) redirect(destination("/login", "error", error.message));
  redirect("/dashboard");
}

export async function signup(formData: FormData) {
  const email = value(formData, "email");
  const password = value(formData, "password");
  const origin = await requestOrigin();

  if (password.length < 8) {
    redirect(destination("/signup", "error", "Password must be at least 8 characters."));
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${origin}/auth/confirm` },
  });

  if (error) redirect(destination("/signup", "error", error.message));
  if (data.session) redirect("/dashboard");
  redirect(destination("/login", "message", "Check your email to confirm your account."));
}

export async function requestPasswordReset(formData: FormData) {
  const email = value(formData, "email");
  const origin = await requestOrigin();
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/confirm?next=/update-password`,
  });

  if (error) redirect(destination("/forgot-password", "error", error.message));
  redirect(destination("/login", "message", "If an account exists, a reset link is on its way."));
}

export async function updatePassword(formData: FormData) {
  const password = value(formData, "password");
  if (password.length < 8) {
    redirect(destination("/update-password", "error", "Password must be at least 8 characters."));
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(destination("/update-password", "error", error.message));
  redirect(destination("/dashboard", "message", "Your password has been updated."));
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
