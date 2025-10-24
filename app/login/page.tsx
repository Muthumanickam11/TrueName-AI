"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import LoginForm from "@/components/LoginForm"
import GoogleLoginButton from "@/components/GoogleLoginButton"

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (email: string, password: string) => {
    setIsLoading(true)
    setError("")
    try {
      // Temporary: Skip auth validation and go directly to dashboard
      router.push("/dashboard")
    } catch (err) {
      setError("Navigation failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async (idToken: string) => {
    setIsLoading(true)
    setError("")
    try {
      // Temporary: Skip auth validation and go directly to dashboard
      router.push("/dashboard")
    } catch (err) {
      setError("Navigation failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 text-justify italic">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">TrueName AI</h1>
            <p className="text-muted-foreground">Find the correct native form of any name</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
          )}

          {/* Login Form */}
          <LoginForm onSubmit={handleLogin} isLoading={isLoading} />

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-border"></div>
            <span className="px-3 text-sm text-muted-foreground">or continue with</span>
            <div className="flex-1 border-t border-border"></div>
          </div>

          {/* Google Login */}
          <GoogleLoginButton onSuccess={handleGoogleLogin} isLoading={isLoading} />

          {/* Sign Up Link */}
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary font-semibold hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
