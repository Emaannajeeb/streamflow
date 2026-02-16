"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"
import { useEffect, useState } from "react"

interface TokenPrice {
  symbol: string
  price: number
  change24h: number
  icon: string
}

export function PriceTicker() {
  const [prices, setPrices] = useState<TokenPrice[]>([
    { symbol: "SOL", price: 98.45, change24h: 2.34, icon: "🟣" },
    { symbol: "USDC", price: 1.0, change24h: 0.01, icon: "🔵" },
    { symbol: "BONK", price: 0.000023, change24h: -1.23, icon: "🟠" },
  ])

  useEffect(() => {
    // Simulate real-time price updates
    const interval = setInterval(() => {
      setPrices((prev) =>
        prev.map((token) => ({
          ...token,
          price: token.price + (Math.random() - 0.5) * 0.1,
          change24h: token.change24h + (Math.random() - 0.5) * 0.2,
        })),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-muted-foreground">Live Prices</h3>
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        </div>
        <div className="mt-3 flex gap-6">
          {prices.map((token) => (
            <div key={token.symbol} className="flex items-center gap-2">
              <span className="text-lg">{token.icon}</span>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-medium">{token.symbol}</span>
                  <span className="text-sm">${token.price.toFixed(token.symbol === "BONK" ? 6 : 2)}</span>
                </div>
                <div
                  className={`flex items-center gap-1 text-xs ${token.change24h >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {token.change24h >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {Math.abs(token.change24h).toFixed(2)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
