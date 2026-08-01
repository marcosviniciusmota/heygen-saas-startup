import { AuthForm } from "@/components/auth-form";
import { login } from "@/app/auth/actions";

type Props = { searchParams: Promise<{ error?: string; message?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const query = await searchParams;
  return <AuthForm action={login} title="Welcome back" description="Sign in to continue creating with Frameflow." mode="login" error={query.error} message={query.message} />;
}
