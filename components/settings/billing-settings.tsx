"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CreditCard, Download, FileText, Zap, TrendingUp } from "lucide-react"
import { toast } from "sonner"

export function BillingSettings() {
  const [currentPlan] = useState({
    name: "Pro",
    price: "$29",
    period: "month",
    features: ["Unlimited streams", "Advanced analytics", "Priority support", "API access"],
  })

  const [usage] = useState({
    streams: { current: 45, limit: 100 },
    recipients: { current: 23, limit: 50 },
    volume: { current: 12500, limit: 25000 },
  })

  const [paymentMethods] = useState([
    { id: "1", type: "card", last4: "4242", brand: "Visa", expires: "12/25", default: true },
    { id: "2", type: "card", last4: "5555", brand: "Mastercard", expires: "08/26", default: false },
  ])

  const exportTransactions = (format: string) => {
    toast.success(`Exporting transactions as ${format.toUpperCase()}...`)
  }

  return (
    <div className="space-y-6">
      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Current Plan
          </CardTitle>
          <CardDescription>Manage your subscription and billing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">{currentPlan.name} Plan</h3>
              <p className="text-muted-foreground">
                {currentPlan.price}/{currentPlan.period}
              </p>
            </div>
            <Badge variant="default">Active</Badge>
          </div>

          <div className="space-y-2">
            {currentPlan.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <div className="h-1.5 w-1.5 bg-primary rounded-full" />
                {feature}
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 bg-transparent">
              Change Plan
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              Cancel Subscription
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage Limits */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Usage This Month
          </CardTitle>
          <CardDescription>Track your current usage against plan limits</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Active Streams</span>
              <span>
                {usage.streams.current}/{usage.streams.limit}
              </span>
            </div>
            <Progress value={(usage.streams.current / usage.streams.limit) * 100} />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Recipients</span>
              <span>
                {usage.recipients.current}/{usage.recipients.limit}
              </span>
            </div>
            <Progress value={(usage.recipients.current / usage.recipients.limit) * 100} />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Monthly Volume (USD)</span>
              <span>
                ${usage.volume.current.toLocaleString()}/${usage.volume.limit.toLocaleString()}
              </span>
            </div>
            <Progress value={(usage.volume.current / usage.volume.limit) * 100} />
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Payment Methods
          </CardTitle>
          <CardDescription>Manage your payment methods</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button className="w-full">Add Payment Method</Button>

          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <div key={method.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">
                        {method.brand} •••• {method.last4}
                      </span>
                      {method.default && <Badge variant="secondary">Default</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">Expires {method.expires}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!method.default && (
                    <Button variant="outline" size="sm">
                      Set Default
                    </Button>
                  )}
                  <Button variant="ghost" size="sm">
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Data
          </CardTitle>
          <CardDescription>Download your transaction history and reports</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => exportTransactions("csv")} className="justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Transaction History (CSV)
            </Button>
            <Button variant="outline" onClick={() => exportTransactions("pdf")} className="justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Tax Report (PDF)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
