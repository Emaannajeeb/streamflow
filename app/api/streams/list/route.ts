import { type NextRequest, NextResponse } from "next/server"

interface StreamListResponse {
  success: boolean
  streams?: Array<{
    id: string
    recipientAddress: string
    tokenMint: string
    amountPerPayment: number
    frequency: string
    status: string
    nextPayment: string
    totalPaid: number
    totalAmount: number
    createdAt: string
  }>
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
  error?: string
}

export async function GET(request: NextRequest) {
  try {
    const user = await authenticateRequest(request)
    if (!user) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    // Fetch streams from database with filters
    const result = await fetchUserStreams({
      userId: user.id,
      page,
      limit,
      status,
      search,
    })

    const response: StreamListResponse = {
      success: true,
      streams: result.streams,
      pagination: result.pagination,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Stream list error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch streams" }, { status: 500 })
  }
}

async function fetchUserStreams(params: any) {
  // Mock data - implement actual database query
  const mockStreams = [
    {
      id: "stream_1",
      recipientAddress: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
      tokenMint: "So11111111111111111111111111111111111111112",
      amountPerPayment: 100,
      frequency: "weekly",
      status: "active",
      nextPayment: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      totalPaid: 400,
      totalAmount: 1000,
      createdAt: new Date().toISOString(),
    },
  ]

  return {
    streams: mockStreams,
    pagination: {
      page: params.page,
      limit: params.limit,
      total: mockStreams.length,
      totalPages: Math.ceil(mockStreams.length / params.limit),
    },
  }
}

async function authenticateRequest(request: NextRequest) {
  const authHeader = request.headers.get("authorization")
  const token = authHeader?.replace("Bearer ", "")
  return await verifyJWT(token || "")
}

async function verifyJWT(token: string) {
  if (!token) return null
  return {
    id: "user_123",
    walletAddress: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  }
}
