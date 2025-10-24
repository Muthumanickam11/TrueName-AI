import { authApi } from "@/lib/api"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    const response = await authApi.login(email, password)

    return Response.json(response)
  } catch (error: any) {
    return Response.json({ error: error.message || "Login failed" }, { status: 400 })
  }
}
