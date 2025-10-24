import { authApi } from "@/lib/api"

export async function POST(request: Request) {
  try {
    const { id_token } = await request.json()

    const response = await authApi.googleLogin(id_token)

    return Response.json(response)
  } catch (error: any) {
    return Response.json({ error: error.message || "Google login failed" }, { status: 400 })
  }
}
