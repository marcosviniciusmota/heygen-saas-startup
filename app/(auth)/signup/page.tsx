import { AuthForm } from "@/components/auth-form";
import { signup } from "@/app/auth/actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function SignupPage({ searchParams }: Props) {
  const query = await searchParams;
  return <AuthForm action={signup} title="Create your account" description="Start turning ideas into polished video content." mode="signup" error={query.error} />;
}
