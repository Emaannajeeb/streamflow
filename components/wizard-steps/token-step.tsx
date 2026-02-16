"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coins, RefreshCw } from "lucide-react"
import { useState } from "react"

interface TokenData {
  symbol: string
  balance: number
  usdPrice: number
}

interface TokenStepProps {
  data: TokenData
  onUpdate: (data: Partial<TokenData>) => void
}

const availableTokens = [
  {
    symbol: "SOL",
    name: "Solana",
    balance: 12.45,
    usdPrice: 98.45,
    icon: "🟣",
    description: "Native Solana token",
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    balance: 1250.0,
    usdPrice: 1.0,
    icon: "🔵",
    description: "Stablecoin pegged to USD",
  },
  {
    symbol: "BONK",
    name: "Bonk",
    balance: 1000000,
    usdPrice: 0.000023,
    icon: "🟠",
    description: "Solana meme token",
  },
]

export function TokenStep({ data, onUpdate }: TokenStepProps) {
  const [refreshing, setRefreshing] = useState(false)

  const handleTokenSelect = (token: (typeof availableTokens)[0]) => {
    onUpdate({
      symbol: token.symbol,
      balance: token.balance,
      usdPrice: token.usdPrice,
    })
  }

  const refreshBalances = async () => {
    setRefreshing(true)
    // Simulate balance refresh
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setRefreshing(false)
  }

  const selectedToken = availableTokens.find((token) => token.symbol === data.symbol)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Coins className="h-5 w-5" />
                Select Token
              </CardTitle>
              <CardDescription>Choose the token you want to stream to the recipient</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={refreshBalances}
              disabled={refreshing}
              className="flex items-center gap-2 bg-transparent"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {availableTokens.map((token) => (
              <Card
                key={token.symbol}
                className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                  data.symbol === token.symbol ? "ring-2 ring-primary bg-primary/5" : ""
                }`}
                onClick={() => handleTokenSelect(token)}
              >
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{token.icon}</span>
                        <div>
                          <p className="font-semibold">{token.symbol}</p>
                          <p className="text-xs text-muted-foreground">{token.name}</p>
                        </div>
                      </div>
                      {data.symbol === token.symbol && (
                        <Badge variant="default" className="text-xs">
                          Selected
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Balance:</span>
                        <span className="text-sm font-medium">
                          {token.balance.toLocaleString()} {token.symbol}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">USD Value:</span>
                        <span className="text-sm font-medium">
                          ${(token.balance * token.usdPrice).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Price:</span>
                        <span className="text-sm font-medium">${token.usdPrice.toFixed(6)}</span>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground">{token.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedToken && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selectedToken.icon}</span>
              <div className="flex-1">
                <p className="font-medium text-green-900">
                  {selectedToken.name} ({selectedToken.symbol}) Selected
                </p>
                <p className="text-sm text-green-700">
                  Available balance: {selectedToken.balance.toLocaleString()} {selectedToken.symbol} ( $
                  {(selectedToken.balance * selectedToken.usdPrice).toLocaleString()})
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-5 w-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">
              i
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-blue-900">Token Information</p>
              <p className="text-xs text-blue-700">
                Make sure you have sufficient balance to cover all planned payments plus gas fees. Prices are updated in
                real-time but may fluctuate during stream execution.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
