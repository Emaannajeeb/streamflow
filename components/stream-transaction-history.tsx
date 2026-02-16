"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, CheckCircle, XCircle, Clock } from "lucide-react"

interface Transaction {
  id: string
  signature: string
  amount: string
  status: "success" | "failed" | "pending"
  timestamp: string
  gasUsed: string
  blockNumber: number
}

const mockTransactions: Transaction[] = [
  {
    id: "1",
    signature: "5KJp9X2vR8qN3mL7wY4tE6uH9sA1bC3dF2gH8jK5mN7pQ9rS2vX4yZ6aB8cD1eF3gH5jK7mN9pQ2rS4vX6yZ8aB",
    amount: "1.0 SOL",
    status: "success",
    timestamp: "2024-01-20T14:30:00Z",
    gasUsed: "0.000005 SOL",
    blockNumber: 234567890,
  },
  {
    id: "2",
    signature: "3mL7wY4tE6uH9sA1bC3dF2gH8jK5mN7pQ9rS2vX4yZ6aB8cD1eF3gH5jK7mN9pQ2rS4vX6yZ8aB1cD3eF5gH7jK",
    amount: "1.0 SOL",
    status: "success",
    timestamp: "2024-01-19T14:30:00Z",
    gasUsed: "0.000005 SOL",
    blockNumber: 234567889,
  },
  {
    id: "3",
    signature: "7wY4tE6uH9sA1bC3dF2gH8jK5mN7pQ9rS2vX4yZ6aB8cD1eF3gH5jK7mN9pQ2rS4vX6yZ8aB1cD3eF5gH7jK9mL",
    amount: "1.0 SOL",
    status: "pending",
    timestamp: "2024-01-18T14:30:00Z",
    gasUsed: "0.000005 SOL",
    blockNumber: 234567888,
  },
]

interface StreamTransactionHistoryProps {
  streamId: string
}

export function StreamTransactionHistory({ streamId }: StreamTransactionHistoryProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "failed":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "default"
      case "failed":
        return "destructive"
      case "pending":
        return "secondary"
      default:
        return "secondary"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction History</CardTitle>
        <CardDescription>All payments made through this stream</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockTransactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                {getStatusIcon(tx.status)}
                <div>
                  <p className="font-medium">{tx.amount}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(tx.timestamp).toLocaleDateString()} at {new Date(tx.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-medium">Block #{tx.blockNumber}</p>
                  <p className="text-xs text-muted-foreground">Gas: {tx.gasUsed}</p>
                </div>
                <Badge variant={getStatusColor(tx.status)}>{tx.status}</Badge>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
