"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock } from "lucide-react"
import { useEffect } from "react"

interface ScheduleData {
  frequency: string
  startDate: string
  endDate: string
  duration: number
  totalPayments: number
}

interface AmountData {
  perPayment: number
  totalAmount: number
  usdValue: number
}

interface ScheduleStepProps {
  data: ScheduleData
  amount: AmountData
  onUpdate: (data: Partial<ScheduleData>) => void
}

const frequencyOptions = [
  { value: "daily", label: "Daily", days: 1 },
  { value: "weekly", label: "Weekly", days: 7 },
  { value: "bi-weekly", label: "Bi-weekly", days: 14 },
  { value: "monthly", label: "Monthly", days: 30 },
]

export function ScheduleStep({ data, amount, onUpdate }: ScheduleStepProps) {
  useEffect(() => {
    if (data.startDate && data.endDate && data.frequency && amount.perPayment > 0) {
      const start = new Date(data.startDate)
      const end = new Date(data.endDate)
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      const frequencyDays = frequencyOptions.find((f) => f.value === data.frequency)?.days || 1
      const totalPayments = Math.floor(diffDays / frequencyDays) + 1

      onUpdate({ duration: diffDays, totalPayments })
    }
  }, [data.startDate, data.endDate, data.frequency, amount.perPayment, onUpdate])

  const handleFrequencyChange = (frequency: string) => {
    onUpdate({ frequency })
  }

  const handleStartDateChange = (startDate: string) => {
    onUpdate({ startDate })
  }

  const handleEndDateChange = (endDate: string) => {
    onUpdate({ endDate })
  }

  const getMinDate = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split("T")[0]
  }

  const getMinEndDate = () => {
    if (!data.startDate) return getMinDate()
    const startDate = new Date(data.startDate)
    startDate.setDate(startDate.getDate() + 1)
    return startDate.toISOString().split("T")[0]
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Payment Schedule
          </CardTitle>
          <CardDescription>Configure when and how often payments should be made</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="frequency">Payment Frequency</Label>
              <Select value={data.frequency} onValueChange={handleFrequencyChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  {frequencyOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date</Label>
              <Input
                id="start-date"
                type="date"
                min={getMinDate()}
                value={data.startDate}
                onChange={(e) => handleStartDateChange(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="end-date">End Date</Label>
              <Input
                id="end-date"
                type="date"
                min={getMinEndDate()}
                value={data.endDate}
                onChange={(e) => handleEndDateChange(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {data.totalPayments > 0 && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Schedule Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Payments</p>
                <p className="text-2xl font-bold text-blue-900">{data.totalPayments}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="text-2xl font-bold text-blue-900">{data.duration} days</p>
              </div>
            </div>
            <div className="pt-2 border-t border-blue-200">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-blue-700">Frequency:</p>
                  <p className="font-medium text-blue-900">
                    {frequencyOptions.find((f) => f.value === data.frequency)?.label}
                  </p>
                </div>
                <div>
                  <p className="text-blue-700">First Payment:</p>
                  <p className="font-medium text-blue-900">
                    {data.startDate ? new Date(data.startDate).toLocaleDateString() : "Not set"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-5 w-5 rounded-full bg-yellow-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">
              !
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-yellow-900">Schedule Information</p>
              <p className="text-xs text-yellow-700">
                The first payment will be made on the start date, then continue at the specified frequency until the end
                date. Make sure you have sufficient balance for all payments plus gas fees.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
