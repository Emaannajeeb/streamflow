"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

interface WalletContextType {
  connected: boolean
  connecting: boolean
  publicKey: string | null
  balance: number
  connect: () => Promise<void>
  disconnect: () => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [publicKey, setPublicKey] = useState<string | null>(null)
  const [balance, setBalance] = useState(0)

  const connect = useCallback(async () => {
    if (connecting) return

    setConnecting(true)
    try {
      // Check if we're in a browser environment
      if (typeof window === "undefined") {
        throw new Error("Wallet connection only available in browser")
      }

      // For now, simulate Solana wallet connection - replace with actual Solana wallet adapter
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Simulate successful Solana wallet connection
      setConnected(true)
      setPublicKey("7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU")
      setBalance(12.45)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown wallet connection error"
      console.error("Solana wallet connection failed:", errorMessage)

      // Reset states on error
      setConnected(false)
      setPublicKey(null)
      setBalance(0)

      // Re-throw with clear message for UI handling
      throw new Error(`Failed to connect Solana wallet: ${errorMessage}`)
    } finally {
      setConnecting(false)
    }
  }, [connecting])

  const disconnect = useCallback(() => {
    setConnected(false)
    setPublicKey(null)
    setBalance(0)
  }, [])

  return (
    <WalletContext.Provider
      value={{
        connected,
        connecting,
        publicKey,
        balance,
        connect,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}
