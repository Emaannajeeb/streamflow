"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ExternalLink, Copy, ArrowRight, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import type { StreamFormData } from "@/components/stream-creation-wizard"

interface SuccessStepProps {
  formData: StreamFormData
}

export function SuccessStep({ formData }: SuccessStepProps) {
  const router = useRouter()

  // Mock transaction data - in real app, this would come from the actual transaction
  const mockTransactionData = {
    signature: "5KJp9X2vR8qN3mL7wY4tE6uH9sA1bC3dF2gH8jK5mN7pQ9rS2vX4yZ6aB8cD1eF3gH5jK7mN9pQ2rS4vX6yZ8aB",
    streamId: "SF_" + Math.random().toString(36).substr(2, 9).toUpperCase(),
    blockNumber: 234567890,
    gasUsed: "0.000025 SOL",
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // Show toast notification in real app
  }

  const viewOnExplorer = () => {
    // Open Solana explorer with transaction signature
    window.open(`https://explorer.solana.com/tx/${mockTransactionData.signature}`, "_blank")
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Success Header */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-8 text-center">
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-green-900">Stream Created Successfully!</h1>
              <p className="text-green-700 mt-2">
                Your payment stream has been set up and will start on{" "}
                {new Date(formData.schedule.startDate).toLocaleDateString()}
              </p>
            </div>
            <Badge variant="default" className="text-sm">
              Stream ID: {mockTransactionData.streamId}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Transaction Details */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction Details</CardTitle>
          <CardDescription>Your stream creation transaction has been confirmed on the blockchain</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Transaction Signature:</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono">
                  {mockTransactionData.signature.slice(0, 16)}...{mockTransactionData.signature.slice(-16)}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(mockTransactionData.signature)}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" onClick={viewOnExplorer} className="h-6 w-6 p-0">
                  <ExternalLink className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Block Number:</span>
              <span className="text-sm font-medium">{mockTransactionData.blockNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Gas Used:</span>
              <span className="text-sm font-medium">{mockTransactionData.gasUsed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-muted-foreground">Status:</span>
              <Badge variant="default" className="text-xs">
                Confirmed
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stream Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Stream Summary</CardTitle>
          <CardDescription>Overview of your newly created payment stream</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Recipient</p>
              <p className="font-medium">
                {formData.recipient.name ||
                  `${formData.recipient.address.slice(0, 8)}...${formData.recipient.address.slice(-8)}`}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="font-medium">
                {formData.amount.totalAmount.toFixed(6)} {formData.token.symbol}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Payment Frequency</p>
              <p className="font-medium capitalize">{formData.schedule.frequency}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Payments</p>
              <p className="font-medium">{formData.schedule.totalPayments}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Next Steps */}
      <Card>
        <CardHeader>
          <CardTitle>What's Next?</CardTitle>
          <CardDescription>Here's what you can do now</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium">Stream is Active</p>
                <p className="text-xs text-muted-foreground">
                  First payment will be made on {new Date(formData.schedule.startDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium">Monitor Progress</p>
                <p className="text-xs text-muted-foreground">
                  Track payments and manage your stream from the dashboard
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium">Recipient Notified</p>
                <p className="text-xs text-muted-foreground">The recipient can now see the incoming stream</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-center">
        <Button variant="outline" onClick={() => router.push("/")} className="flex items-center gap-2 bg-transparent">
          <Home className="h-4 w-4" />
          Back to Dashboard
        </Button>
        <Button onClick={() => router.push("/streams")} className="flex items-center gap-2">
          <ArrowRight className="h-4 w-4" />
          View All Streams
        </Button>
      </div>
    </div>
  )
}
