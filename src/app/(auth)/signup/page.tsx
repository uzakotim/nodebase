import { RegisterForm } from "@/features/auth/components/RegisterForm"
import { requireUnauth } from "@/lib/auth-utils"

async function Page() {
  await requireUnauth();
  return (
    <RegisterForm />
  )
}

export default Page
