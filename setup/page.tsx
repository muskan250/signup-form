import { createClient, isSupabaseConfigured } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import SetupForm from "@/components/setup-form"

export default async function SetupPage() {
  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <h1 className="text-2xl font-bold mb-4 text-gray-900">Connect Supabase to get started</h1>
      </div>
    )
  }

  const supabase = createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Check if profile is already completed
  const { data: profile } = await supabase.from("profiles").select("profile_completed").eq("id", user.id).single()

  if (profile?.profile_completed) {
    redirect("/profile")
  }

  return (
    <div className="min-h-screen bg-white">
      <SetupForm />
    </div>
  )
}
