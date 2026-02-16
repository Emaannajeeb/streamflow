"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

interface UpcomingPayment {
  id: string
  recipient: string
  amount: string
  token: string
  timeRemaining: number // in minutes
  status: "pending" | "processing" | "scheduled"
}

export function PaymentTimeline() {
  const [payments, setPayments] = useState<UpcomingPayment[]>([
    { id: "1", recipient: "7xKX...gAsU", amount: "10", token: "SOL", timeRemaining: 135, status: "scheduled" },
    { id: "2", recipient: "9mWs...kLpQ", amount: "50", token: "USDC", timeRemaining: 480, status: "scheduled" },
    { id: "3", recipient: "4nRt...vBxM", amount: "5", token: "SOL", timeRemaining: 720, status: "pending" },
    { id: "4", recipient: "2kLp...xMnQ", amount: "100", token: "USDC", timeRemaining: 1440, status: "scheduled" },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setPayments((prev) =>
        prev.map((payment) => ({
          ...payment,
          timeRemaining: Math.max(0, payment.timeRemaining - 1),
        })),
      )
    }, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  const formatTimeRemaining = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    if (minutes < 1440) return `${Math.floor(minutes / 60)}h ${minutes % 60}m`
    return `${Math.floor(minutes / 1440)}d ${Math.floor((minutes % 1440) / 60)}h`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-4 w-4" />
          Upcoming Payments
        </CardTitle>
        <CardDescription>Next scheduled payments in your active streams</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {payments.slice(0, 4).map((payment, index) => (
            <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-medium">{payment.recipient}</p>
                  <p className="text-xs text-muted-foreground">
                    {payment.amount} {payment.token}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant={payment.status === "scheduled" ? "default" : "secondary"}>{payment.status}</Badge>
                <div className="text-right">
                  <p className="text-sm font-medium">{formatTimeRemaining(payment.timeRemaining)}</p>
                  <p className="text-xs text-muted-foreground">remaining</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
