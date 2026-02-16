"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, Plus, Trash2, ExternalLink, Copy, CheckCircle, AlertTriangle } from "lucide-react"
import { useState } from "react"

interface ConnectedWallet {
  id: string
  address: string
  name: string
  type: "phantom" | "solflare" | "ledger" | "other"
  balance: number
  isActive: boolean
  lastUsed: string
}

const mockWallets: ConnectedWallet[] = [
  {
    id: "1",
    address: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    name: "Main Wallet",
    type: "phantom",
    balance: 12.45,
    isActive: true,
    lastUsed: "2024-01-20T14:30:00Z",
  },
  {
    id: "2",
    address: "9mWsKLpQxMnRtVbxCkUvQpNrTyHjFgLmPqAzBcDeFgHi",
    name: "Trading Wallet",
    type: "solflare",
    balance: 5.23,
    isActive: false,
    lastUsed: "2024-01-18T10:15:00Z",
  },
  {
    id: "3",
    address: "4nRtvBxMcVwYzLpQrHjFgKmNqAzBcDeFgHiJkLmNoPqR",
    name: "Hardware Wallet",
    type: "ledger",
    balance: 25.67,
    isActive: false,
    lastUsed: "2024-01-15T16:45:00Z",
  },
]

export function WalletSettings() {
  const [wallets, setWallets] = useState<ConnectedWallet[]>(mockWallets)

  const getWalletIcon = (type: string) => {
    switch (type) {
      case "phantom":
        return "👻"
      case "solflare":
        return "🔥"
      case "ledger":
        return "🔒"
      default:
        return "💼"
    }
  }

  const handleSetActive = (walletId: string) => {
    setWallets((prev) =>
      prev.map((wallet) => ({
        ...wallet,
        isActive: wallet.id === walletId,
      })),
    )
  }

  const handleRemoveWallet = (walletId: string) => {
    setWallets((prev) => prev.filter((wallet) => wallet.id !== walletId))
  }

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
  }

  const viewOnExplorer = (address: string) => {
    window.open(`https://explorer.solana.com/address/${address}`, "_blank")
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Connected Wallets
              </CardTitle>
              <CardDescription>Manage your connected Solana wallets</CardDescription>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Connect Wallet
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {wallets.map((wallet) => (
            <Card key={wallet.id} className={`${wallet.isActive ? "ring-2 ring-primary bg-primary/5" : ""}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-2xl">{getWalletIcon(wallet.type)}</div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{wallet.name}</p>
                        {wallet.isActive && (
                          <Badge variant="default" className="text-xs">
                            Active
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground font-mono">
                        {wallet.address.slice(0, 16)}...{wallet.address.slice(-16)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Last used: {new Date(wallet.lastUsed).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-medium">{wallet.balance.toFixed(2)} SOL</p>
                      <p className="text-xs text-muted-foreground">≈ ${(wallet.balance * 98.45).toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyAddress(wallet.address)}
                        className="h-8 w-8 p-0"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => viewOnExplorer(wallet.address)}
                        className="h-8 w-8 p-0"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                      {!wallet.isActive && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSetActive(wallet.id)}
                          className="h-8 w-8 p-0"
                        >
                          <CheckCircle className="h-3 w-3" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveWallet(wallet.id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Wallet Security</CardTitle>
          <CardDescription>Security recommendations for your wallets</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription>All connected wallets are using secure connections</AlertDescription>
          </Alert>
          <Alert>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription>
              Consider using a hardware wallet for large amounts. Hardware wallets provide the highest level of security
              for your crypto assets.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Supported Wallets</CardTitle>
          <CardDescription>Compatible wallet providers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { name: "Phantom", icon: "👻", description: "Most popular Solana wallet" },
              { name: "Solflare", icon: "🔥", description: "Feature-rich web wallet" },
              { name: "Ledger", icon: "🔒", description: "Hardware wallet security" },
            ].map((wallet) => (
              <div key={wallet.name} className="flex items-center gap-3 p-3 border rounded-lg">
                <span className="text-2xl">{wallet.icon}</span>
                <div>
                  <p className="font-medium">{wallet.name}</p>
                  <p className="text-xs text-muted-foreground">{wallet.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
