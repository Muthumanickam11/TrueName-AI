"use client"

import { useAuth } from "@/context/AuthContext"
import ProtectedRoute from "@/components/ProtectedRoute"
import Navigation from "@/components/Navigation"
import NameForm from "@/components/NameForm"
import ResultCard from "@/components/ResultCard"
import { useState } from "react"

interface NameResult {
  original_name: string
  corrected_name: string
  native_script: string
  pronunciation?: string
  confidence?: number
}

export default function DashboardPage() {
  const { user } = useAuth()
  const [result, setResult] = useState<NameResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleNameSubmit = async (name: string, district?: string, country?: string, language?: string) => {
    setIsLoading(true)
    setError("")
    setResult(null)

    try {
      const response = await fetch("/api/names/correct", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("authToken")}`,
        },
        body: JSON.stringify({ name, district, country, language }),
      })

      if (!response.ok) {
        throw new Error("Failed to correct name")
      }

      const data = await response.json()
      setResult(data)
    } catch (err: any) {
      setError(err.message || "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navigation />

        <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
          {/* Header */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4 text-balance">
              Find the Correct Native Form of Any Name
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Discover authentic native names with AI-powered correction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Form Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6">Enter Name Details</h2>
              <NameForm onSubmit={handleNameSubmit} isLoading={isLoading} />
            </div>

            {/* Result Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6">Result</h2>
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm mb-4">{error}</div>
              )}
              {isLoading && (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
              )}
              {result && !isLoading && <ResultCard result={result} />}
              {!result && !isLoading && !error && (
                <div className="text-center py-12 text-muted-foreground">
                  <p>Submit a name to see the corrected native form</p>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
