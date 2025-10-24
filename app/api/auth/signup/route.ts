import { authApi } from "@/lib/api"

export async function POST(request: Request) {
  try {
    const { name, email, password } = await request.json()

    const response = await authApi.signup(name, email, password)

    return Response.json(response)
  } catch (error: any) {
    return Response.json({ error: error.message || "Signup failed" }, { status: 400 })
  }
}
