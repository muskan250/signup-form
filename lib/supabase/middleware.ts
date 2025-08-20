import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

// Check if Supabase environment variables are available
export const isSupabaseConfigured =
  typeof process.env.NEXT_PUBLIC_SUPABASE_URL === "string" &&
  process.env.NEXT_PUBLIC_SUPABASE_URL.length > 0 &&
  typeof process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === "string" &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.length > 0

export async function updateSession(request: NextRequest) {
  // If Supabase is not configured, just continue without auth
  if (!isSupabaseConfigured) {
    return NextResponse.next({
      request,
    })
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
        },
      },
    },
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Protected routes logic
  const isAuthRoute = request.nextUrl.pathname.startsWith("/auth/")
  const isSetupRoute = request.nextUrl.pathname === "/setup"
  const isProfileRoute = request.nextUrl.pathname === "/profile"

  // Redirect authenticated users away from auth pages
  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL("/", request.url))
  }

  // Redirect unauthenticated users to login
  if (!isAuthRoute && !isSetupRoute && !user) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // Check profile completion for profile route
  if (user && isProfileRoute) {
    const { data: profile } = await supabase.from("profiles").select("profile_completed").eq("id", user.id).single()

    if (!profile?.profile_completed) {
      return NextResponse.redirect(new URL("/setup", request.url))
    }
  }

  // Redirect to setup if profile not completed (except for auth and setup routes)
  if (user && !isAuthRoute && !isSetupRoute) {
    const { data: profile } = await supabase.from("profiles").select("profile_completed").eq("id", user.id).single()

    if (!profile?.profile_completed && !isProfileRoute) {
      return NextResponse.redirect(new URL("/setup", request.url))
    }
  }

  return supabaseResponse
}
