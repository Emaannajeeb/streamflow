import { type NextRequest, NextResponse } from "next/server"

interface PriceResponse {
  success: boolean
  prices?: {
    [symbol: string]: {
      usd: number
      change24h: number
      lastUpdated: string
    }
  }
  error?: string
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const symbols = searchParams.get("symbols")?.split(",") || ["SOL", "USDC", "BONK"]

    // Fetch current prices from external API or cache
    const prices = await fetchTokenPrices(symbols)

    const response: PriceResponse = {
      success: true,
      prices,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error("Price fetch error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch prices" }, { status: 500 })
  }
}

async function fetchTokenPrices(symbols: string[]) {
  // Mock price data - implement actual price API integration (CoinGecko, Jupiter, etc.)
  const mockPrices: { [key: string]: any } = {
    SOL: {
      usd: 98.45,
      change24h: 2.34,
      lastUpdated: new Date().toISOString(),
    },
    USDC: {
      usd: 1.0,
      change24h: 0.01,
      lastUpdated: new Date().toISOString(),
    },
    BONK: {
      usd: 0.000023,
      change24h: -1.45,
      lastUpdated: new Date().toISOString(),
    },
  }

  const result: { [key: string]: any } = {}
  symbols.forEach((symbol) => {
    if (mockPrices[symbol]) {
      result[symbol] = mockPrices[symbol]
    }
  })

  return result
}
