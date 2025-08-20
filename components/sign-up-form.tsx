"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { CeropeFooter } from "./cerope-footer"
import { Loader2 } from "lucide-react"
import Link from "next/link"
import { signUp } from "@/lib/actions"

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-black hover:bg-gray-800 text-white font-medium h-12 rounded-lg"
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Creating account...
        </>
      ) : (
        "Sign Up"
      )}
    </Button>
  )
}

export default function SignUpForm() {
  const [state, formAction] = useActionState(signUp, null)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">C</span>
          </div>
          <span className="text-xl font-bold font-serif">Cerope</span>
        </div>
        <Button variant="outline" className="text-purple-600 border-purple-200 hover:bg-purple-50 bg-transparent">
          Explore More ↗
        </Button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center px-8 lg:px-16">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-bold text-gray-900 font-serif">Set up Your Cerope Account</h1>
            </div>

            <form action={formAction} className="space-y-6">
              {state?.error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {state.error}
                </div>
              )}

              {state?.success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
                  {state.success}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <Input
                    name="name"
                    type="text"
                    placeholder="Name"
                    required
                    className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500 rounded-lg"
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    required
                    className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500 rounded-lg"
                  />
                </div>
                <div>
                  <Input
                    name="password"
                    type="password"
                    placeholder="Password"
                    required
                    minLength={6}
                    className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500 rounded-lg"
                  />
                </div>
                <div>
                  <Input
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm Password"
                    required
                    minLength={6}
                    className="h-12 border-gray-300 focus:border-purple-500 focus:ring-purple-500 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox id="terms" className="mt-1" />
                <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                  I agree to {"Cerope's"} Terms of Service & Privacy Policy
                </label>
              </div>

              <SubmitButton />

              <div className="text-center text-gray-600">
                Already a member?{" "}
                <Link href="/auth/login" className="text-purple-600 hover:text-purple-700 font-medium">
                  Sign in
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side - Illustration */}
        <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-to-br from-blue-100 to-teal-100 p-8">
          <div className="relative">
            <img
              src="/futuristic-figure.png"
              alt="Futuristic fashion illustration"
              className="w-80 h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2">
              <div className="flex items-center space-x-1">
                <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-xs">C</span>
                </div>
                <span className="text-sm font-semibold">Cerope</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CeropeFooter />
    </div>
  )
}
