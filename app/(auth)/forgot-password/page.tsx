import { AuthForm } from "@/components/auth-form";
import { requestPasswordReset } from "@/app/auth/actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function ForgotPasswordPage({ searchParams }: Props) {
  const query = await searchParams;
  return <AuthForm action={requestPasswordReset} title="Reset your password" description="We’ll email you a secure link to choose a new password." mode="forgot" error={query.error} />;
}
