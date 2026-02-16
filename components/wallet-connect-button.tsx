"use client"

import { Button } from "@/components/ui/button"
import { useWallet } from "@/components/wallet-provider"
import { Wallet, Loader2 } from "lucide-react"
import { useState } from "react"

export function WalletConnectButton() {
  const { connected, connecting, publicKey, connect, disconnect } = useWallet()
  const [error, setError] = useState<string | null>(null)

  const handleConnect = async () => {
    try {
      setError(null)
      await connect()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to connect wallet"
      setError(errorMessage)
      console.error("Wallet connection error:", errorMessage)
    }
  }

  if (connected && publicKey) {
    return (
      <Button variant="outline" onClick={disconnect} className="flex items-center gap-2 bg-transparent">
        <Wallet className="h-4 w-4" />
        {publicKey.slice(0, 4)}...{publicKey.slice(-4)}
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <Button onClick={handleConnect} disabled={connecting} className="flex items-center gap-2">
        {connecting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wallet className="h-4 w-4" />}
        {connecting ? "Connecting..." : "Connect Solana Wallet"}
      </Button>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}
