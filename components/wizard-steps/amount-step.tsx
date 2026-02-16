"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calculator, DollarSign, AlertTriangle } from "lucide-react"
import { useState, useEffect } from "react"

interface AmountData {
  perPayment: number
  totalAmount: number
  usdValue: number
}

interface TokenData {
  symbol: string
  balance: number
  usdPrice: number
}

interface AmountStepProps {
  data: AmountData
  token: TokenData
  onUpdate: (data: Partial<AmountData>) => void
}

export function AmountStep({ data, token, onUpdate }: AmountStepProps) {
  const [inputMode, setInputMode] = useState<"per-payment" | "total">("per-payment")
  const [estimatedPayments, setEstimatedPayments] = useState(0)

  useEffect(() => {
    if (data.perPayment > 0) {
      const totalAmount = data.perPayment * estimatedPayments
      const usdValue = totalAmount * token.usdPrice
      onUpdate({ totalAmount, usdValue })
    }
  }, [data.perPayment, estimatedPayments, token.usdPrice, onUpdate])

  useEffect(() => {
    if (data.totalAmount > 0 && data.perPayment > 0) {
      setEstimatedPayments(Math.floor(data.totalAmount / data.perPayment))
    }
  }, [data.totalAmount, data.perPayment])

  const handlePerPaymentChange = (value: number) => {
    onUpdate({ perPayment: value })
  }

  const handleTotalAmountChange = (value: number) => {
    const perPayment = estimatedPayments > 0 ? value / estimatedPayments : 0
    onUpdate({ totalAmount: value, perPayment })
  }

  const setQuickAmount = (percentage: number) => {
    const amount = (token.balance * percentage) / 100
    if (inputMode === "per-payment") {
      handlePerPaymentChange(amount)
    } else {
      handleTotalAmountChange(amount)
    }
  }

  const isInsufficientBalance = data.totalAmount > token.balance

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Payment Amounts
          </CardTitle>
          <CardDescription>Configure how much to send per payment and total stream amount</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Input Mode Toggle */}
          <div className="flex gap-2">
            <Button
              variant={inputMode === "per-payment" ? "default" : "outline"}
              onClick={() => setInputMode("per-payment")}
              className={inputMode === "per-payment" ? "" : "bg-transparent"}
            >
              Per Payment
            </Button>
            <Button
              variant={inputMode === "total" ? "default" : "outline"}
              onClick={() => setInputMode("total")}
              className={inputMode === "total" ? "" : "bg-transparent"}
            >
              Total Amount
            </Button>
          </div>

          {/* Amount Inputs */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="per-payment">Amount per Payment</Label>
              <div className="relative">
                <Input
                  id="per-payment"
                  type="number"
                  step="0.000001"
                  placeholder="0.00"
                  value={data.perPayment || ""}
                  onChange={(e) => handlePerPaymentChange(Number(e.target.value))}
                  className="pr-16"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                  {token.symbol}
                </div>
              </div>
              {data.perPayment > 0 && (
                <p className="text-xs text-muted-foreground">≈ ${(data.perPayment * token.usdPrice).toFixed(2)} USD</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="total-amount">Total Stream Amount</Label>
              <div className="relative">
                <Input
                  id="total-amount"
                  type="number"
                  step="0.000001"
                  placeholder="0.00"
                  value={data.totalAmount || ""}
                  onChange={(e) => handleTotalAmountChange(Number(e.target.value))}
                  className="pr-16"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                  {token.symbol}
                </div>
              </div>
              {data.totalAmount > 0 && (
                <p className="text-xs text-muted-foreground">≈ ${(data.totalAmount * token.usdPrice).toFixed(2)} USD</p>
              )}
            </div>
          </div>

          {/* Quick Amount Buttons */}
          <div className="space-y-2">
            <Label>Quick Select (% of balance)</Label>
            <div className="flex gap-2">
              {[25, 50, 75, 100].map((percentage) => (
                <Button
                  key={percentage}
                  variant="outline"
                  size="sm"
                  onClick={() => setQuickAmount(percentage)}
                  className="bg-transparent"
                >
                  {percentage}%
                </Button>
              ))}
            </div>
          </div>

          {/* Balance Check */}
          {isInsufficientBalance && (
            <Alert className="border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-700">
                Insufficient balance. You need {data.totalAmount.toFixed(6)} {token.symbol} but only have{" "}
                {token.balance.toFixed(6)} {token.symbol} available.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Payment Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Per Payment</p>
              <p className="text-lg font-semibold text-green-900">
                {data.perPayment.toFixed(6)} {token.symbol}
              </p>
              <p className="text-xs text-green-700">≈ ${(data.perPayment * token.usdPrice).toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Amount</p>
              <p className="text-lg font-semibold text-green-900">
                {data.totalAmount.toFixed(6)} {token.symbol}
              </p>
              <p className="text-xs text-green-700">≈ ${(data.totalAmount * token.usdPrice).toFixed(2)}</p>
            </div>
          </div>
          <div className="pt-2 border-t border-green-200">
            <div className="flex justify-between items-center">
              <span className="text-sm text-green-700">Remaining Balance:</span>
              <span className="font-medium text-green-900">
                {(token.balance - data.totalAmount).toFixed(6)} {token.symbol}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
