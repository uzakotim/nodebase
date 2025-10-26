import { requireAuth } from "@/lib/auth-utils";
import { caller } from "@/trpc/server";
import { LogoutButton } from "./logout";
export default async function Home() {

  await requireAuth();
  const data = await caller.getUsers();

  return (
   <div 
   className='min-w-screen min-h-screen flex items-center flex-col justify-center gap-y-6'
   >
    protected server component
    <div>
{JSON.stringify(data)}  
    </div> 
    <LogoutButton />
   </div> 
  );
}
