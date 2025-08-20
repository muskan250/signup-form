import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export default async function AuthCallback({
  searchParams,
}: {
  searchParams: { code?: string; error?: string; error_description?: string }
}) {
  const supabase = createClient()

  if (searchParams.error) {
    console.error("Auth error from email:", searchParams.error, searchParams.error_description)
    const errorParam = encodeURIComponent(searchParams.error_description || searchParams.error)
    redirect(`/auth/login?error=${errorParam}`)
  }

  if (searchParams.code) {
    const { error } = await supabase.auth.exchangeCodeForSession(searchParams.code)

    if (error) {
      console.error("Auth callback error:", error)
      redirect("/auth/login?error=verification_failed")
    }
  }

  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (session) {
    // Check if profile is completed
    const { data: profile } = await supabase
      .from("profiles")
      .select("profile_completed")
      .eq("id", session.user.id)
      .single()

    if (!profile?.profile_completed) {
      redirect("/setup")
    } else {
      redirect("/profile")
    }
  } else {
    redirect("/auth/login")
  }
}
