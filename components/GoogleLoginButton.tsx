"use client"

import { useEffect, useRef } from "react"

interface GoogleLoginButtonProps {
  onSuccess: (idToken: string) => Promise<void>
  isLoading: boolean
}

export default function GoogleLoginButton({ onSuccess, isLoading }: GoogleLoginButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const initializeGoogleSignIn = () => {
      if (!window.google) return // Define callback in window scope so Google can find it
      ;(window as any).handleCredentialResponse = async (response: any) => {
        if (response.credential) {
          await onSuccess(response.credential)
        }
      }

      const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID
      if (!clientId) {
        console.error("[v0] NEXT_PUBLIC_GOOGLE_CLIENT_ID is not set")
        return
      }

      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (window as any).handleCredentialResponse,
      })

      // Render the sign-in button
      if (containerRef.current) {
        window.google.accounts.id.renderButton(containerRef.current, {
          type: "standard",
          size: "large",
          theme: "outline",
          text: "signin_with",
          shape: "rectangular",
          logo_alignment: "left",
        })
      }
    }

    // Load Google Sign-In script
    const script = document.createElement("script")
    script.src = "https://accounts.google.com/gsi/client"
    script.async = true
    script.defer = true
    script.onload = initializeGoogleSignIn
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [onSuccess])

  return <div ref={containerRef} className="w-full flex justify-center" />
}
