const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export async function apiCall(endpoint: string, options: RequestInit = {}, token?: string) {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.detail || `API error: ${response.status}`)
  }

  return response.json()
}

// Auth API calls
export const authApi = {
  signup: (name: string, email: string, password: string) =>
    apiCall("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  login: (email: string, password: string) =>
    apiCall("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  googleLogin: (idToken: string) =>
    apiCall("/auth/google", {
      method: "POST",
      body: JSON.stringify({ id_token: idToken }),
    }),

  getProfile: (token: string) => apiCall("/user/profile", { method: "GET" }, token),
}

// Name Correction API calls
export const nameApi = {
  correctName: (name: string, district?: string, country?: string, language?: string, token?: string) =>
    apiCall(
      "/names/correct",
      {
        method: "POST",
        body: JSON.stringify({
          name,
          district,
          country,
          language,
        }),
      },
      token,
    ),
}
