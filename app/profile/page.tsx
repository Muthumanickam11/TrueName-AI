"use client"

import { useAuth } from "@/context/AuthContext"
import ProtectedRoute from "@/components/ProtectedRoute"
import Navigation from "@/components/Navigation"
import { User, Mail, Calendar } from "lucide-react"

export default function ProfilePage() {
  const { user } = useAuth()

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navigation />

        <main className="max-w-2xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Your Profile</h1>
            <p className="text-lg text-muted-foreground">Manage your account information</p>
          </div>

          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Avatar */}
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center">
                <User size={48} className="text-white" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-6">
              {/* Name */}
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <User size={24} className="text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Full Name</p>
                  <p className="text-lg font-semibold text-foreground">{user?.name}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <Mail size={24} className="text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Email Address</p>
                  <p className="text-lg font-semibold text-foreground">{user?.email}</p>
                </div>
              </div>

              {/* Member Since */}
              <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
                <Calendar size={24} className="text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="text-lg font-semibold text-foreground">
                    {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-700">
                Your account is secure and all your data is encrypted. For additional security options, please contact
                support.
              </p>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
