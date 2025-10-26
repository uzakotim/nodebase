import { LoginForm } from "@/features/auth/components/LoginForm"
import { requireUnauth } from "@/lib/auth-utils";

async function Page() {
  await requireUnauth();
  return (
    <LoginForm />
  )
}

export default Page
