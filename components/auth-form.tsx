import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  description: string;
  error?: string;
  message?: string;
  mode: "login" | "signup" | "forgot" | "update";
  title: string;
};

export function AuthForm({ action, description, error, message, mode, title }: AuthFormProps) {
  const needsEmail = mode !== "update";
  const needsPassword = mode === "login" || mode === "signup" || mode === "update";
  const submitLabel = { login: "Sign in", signup: "Create account", forgot: "Send reset link", update: "Update password" }[mode];

  return (
    <Card className="w-full max-w-md border-0 shadow-2xl shadow-slate-950/10">
      <CardHeader className="gap-2 px-6 pt-6">
        <Link href="/" className="mb-4 text-sm font-bold tracking-tight text-indigo-600">Frameflow</Link>
        <CardTitle className="text-2xl font-semibold tracking-tight">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="px-6 pb-6">
        <form action={action} className="space-y-4">
          {needsEmail ? (
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" required className="h-11" />
            </div>
          ) : null}
          {needsPassword ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {mode === "login" ? <Link href="/forgot-password" className="text-xs font-medium text-indigo-600 hover:underline">Forgot password?</Link> : null}
              </div>
              <Input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} minLength={mode === "login" ? undefined : 8} required className="h-11" />
              {mode === "signup" || mode === "update" ? <p className="text-xs text-muted-foreground">Use at least 8 characters.</p> : null}
            </div>
          ) : null}
          {error ? <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
          {message ? <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p> : null}
          <button type="submit" className="h-11 w-full rounded-lg bg-indigo-600 px-4 text-sm font-semibold text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">{submitLabel}</button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {mode === "login" ? <>New to Frameflow? <Link href="/signup" className="font-semibold text-indigo-600 hover:underline">Create an account</Link></> : null}
          {mode === "signup" ? <>Already have an account? <Link href="/login" className="font-semibold text-indigo-600 hover:underline">Sign in</Link></> : null}
          {mode === "forgot" || mode === "update" ? <Link href="/login" className="font-semibold text-indigo-600 hover:underline">Back to sign in</Link> : null}
        </p>
      </CardContent>
    </Card>
  );
}
