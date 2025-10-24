import { nameApi } from "@/lib/api"

export async function POST(request: Request) {
  try {
    const { name, district, country, language } = await request.json()
    const token = request.headers.get("authorization")?.split(" ")[1]

    const response = await nameApi.correctName(name, district, country, language, token)

    return Response.json(response)
  } catch (error: any) {
    return Response.json({ error: error.message || "Name correction failed" }, { status: 400 })
  }
}
