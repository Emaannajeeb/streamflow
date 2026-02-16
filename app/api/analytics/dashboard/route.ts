import { type NextRequest, NextResponse } from "next/server"

interface DashboardAnalytics {
  success: boolean
  data?: {
    totalStreamed: number
    activeStreams: number
    pendingPayments: number
    monthlyVolume: number
    streamsByStatus: {
      active: number
      paused: number
      completed: number
      cancelled: number
    }
    paymentHistory: Array<{
      date: string
      amount: number
      count: number
    }>
    topRecipients: Array<{
      address: string
      totalReceived: number
      streamCount: number
    }>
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
    const timeframe = searchParams.get("timeframe") || "30d"

    // Fetch analytics data
    const analyticsData = await fetchDashboardAnalytics(user.id, timeframe)

    const response: DashboardAnalytics = {
      success: true,
      data: analyticsData,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Analytics error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch analytics" }, { status: 500 })
  }
}

async function fetchDashboardAnalytics(userId: string, timeframe: string) {
  // Mock analytics data - implement actual database aggregations
  return {
    totalStreamed: 125000,
    activeStreams: 12,
    pendingPayments: 8500,
    monthlyVolume: 45000,
    streamsByStatus: {
      active: 12,
      paused: 3,
      completed: 8,
      cancelled: 2,
    },
    paymentHistory: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      amount: Math.floor(Math.random() * 5000) + 1000,
      count: Math.floor(Math.random() * 10) + 1,
    })).reverse(),
    topRecipients: [
      {
        address: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
        totalReceived: 25000,
        streamCount: 3,
      },
      {
        address: "DRpbCBMxVnDK7maPM5tGv6MvB3v1sRMC7LZ6DiYAhUKr",
        totalReceived: 18500,
        streamCount: 2,
      },
    ],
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
