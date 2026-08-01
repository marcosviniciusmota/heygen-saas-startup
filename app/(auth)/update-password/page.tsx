import { AuthForm } from "@/components/auth-form";
import { updatePassword } from "@/app/auth/actions";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function UpdatePasswordPage({ searchParams }: Props) {
  const query = await searchParams;
  return <AuthForm action={updatePassword} title="Choose a new password" description="Enter a new password for your Frameflow account." mode="update" error={query.error} />;
}
