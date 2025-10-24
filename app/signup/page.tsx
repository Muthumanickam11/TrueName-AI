"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/context/AuthContext"
import SignupForm from "@/components/SignupForm"
import GoogleLoginButton from "@/components/GoogleLoginButton"

export default function SignupPage() {
  const router = useRouter()
  const { signup, googleLogin } = useAuth()
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSignup = async (name: string, email: string, password: string) => {
    setIsLoading(true)
    setError("")
    try {
      await signup(name, email, password)
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message || "Signup failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async (idToken: string) => {
    setIsLoading(true)
    setError("")
    try {
      await googleLogin(idToken)
      router.push("/dashboard")
    } catch (err) {
      setError("Google signup failed")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">TrueName AI</h1>
            <p className="text-muted-foreground">Create your account</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
          )}

          {/* Signup Form */}
          <SignupForm onSubmit={handleSignup} isLoading={isLoading} />

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-border"></div>
            <span className="px-3 text-sm text-muted-foreground">or continue with</span>
            <div className="flex-1 border-t border-border"></div>
          </div>

          {/* Google Login */}
          <GoogleLoginButton onSuccess={handleGoogleLogin} isLoading={isLoading} />

          {/* Login Link */}
          <p className="text-center mt-6 text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
