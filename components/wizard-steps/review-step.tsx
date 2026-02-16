"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Clock, DollarSign, User, Calendar, Loader2 } from "lucide-react"
import type { StreamFormData } from "@/components/stream-creation-wizard"

interface ReviewStepProps {
  formData: StreamFormData
  onUpdate: (section: keyof StreamFormData, data: any) => void
  onCreateStream: () => void
  isCreating: boolean
}

export function ReviewStep({ formData, onUpdate, onCreateStream, isCreating }: ReviewStepProps) {
  const handleAdvancedUpdate = (field: string, value: any) => {
    onUpdate("advanced", { [field]: value })
  }

  const totalCost = formData.amount.totalAmount + formData.advanced.gasEstimate
  const estimatedGasCost = formData.schedule.totalPayments * 0.000005 // Estimated gas per transaction

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Review Stream Details
          </CardTitle>
          <CardDescription>Please review all details before creating your payment stream</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Recipient Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Recipient</h3>
            </div>
            <div className="pl-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Name:</span>
                <span className="text-sm font-medium">{formData.recipient.name || "No name provided"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Address:</span>
                <span className="text-sm font-mono">
                  {formData.recipient.address.slice(0, 8)}...{formData.recipient.address.slice(-8)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Status:</span>
                <Badge variant="default" className="text-xs">
                  Verified
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Payment Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Payment Details</h3>
            </div>
            <div className="pl-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Token:</span>
                <span className="text-sm font-medium">{formData.token.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Amount per Payment:</span>
                <span className="text-sm font-medium">
                  {formData.amount.perPayment.toFixed(6)} {formData.token.symbol}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Amount:</span>
                <span className="text-sm font-medium">
                  {formData.amount.totalAmount.toFixed(6)} {formData.token.symbol}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">USD Value:</span>
                <span className="text-sm font-medium">${formData.amount.usdValue.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Schedule Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Schedule</h3>
            </div>
            <div className="pl-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Frequency:</span>
                <span className="text-sm font-medium capitalize">{formData.schedule.frequency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Start Date:</span>
                <span className="text-sm font-medium">
                  {new Date(formData.schedule.startDate).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">End Date:</span>
                <span className="text-sm font-medium">{new Date(formData.schedule.endDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Total Payments:</span>
                <span className="text-sm font-medium">{formData.schedule.totalPayments}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Duration:</span>
                <span className="text-sm font-medium">{formData.schedule.duration} days</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Cost Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-semibold">Cost Breakdown</h3>
            </div>
            <div className="pl-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Stream Amount:</span>
                <span className="text-sm font-medium">
                  {formData.amount.totalAmount.toFixed(6)} {formData.token.symbol}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Estimated Gas Fees:</span>
                <span className="text-sm font-medium">
                  {estimatedGasCost.toFixed(6)} {formData.token.symbol}
                </span>
              </div>
              <div className="flex justify-between font-semibold">
                <span className="text-sm">Total Cost:</span>
                <span className="text-sm">
                  {(formData.amount.totalAmount + estimatedGasCost).toFixed(6)} {formData.token.symbol}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Options */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Advanced Options</CardTitle>
          <CardDescription>Optional settings for your stream</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Add a description for this stream..."
              value={formData.advanced.description}
              onChange={(e) => handleAdvancedUpdate("description", e.target.value)}
              rows={3}
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="save-template"
              checked={formData.advanced.saveAsTemplate}
              onCheckedChange={(checked) => handleAdvancedUpdate("saveAsTemplate", checked)}
            />
            <Label htmlFor="save-template" className="text-sm">
              Save as template for future use
            </Label>
          </div>

          {formData.advanced.saveAsTemplate && (
            <div className="space-y-2">
              <Label htmlFor="template-name">Template Name</Label>
              <Input
                id="template-name"
                placeholder="Enter template name..."
                value={formData.advanced.templateName}
                onChange={(e) => handleAdvancedUpdate("templateName", e.target.value)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Stream Button */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-green-900">Ready to Create Stream</h3>
              <p className="text-sm text-green-700">
                Once created, the stream will start on {new Date(formData.schedule.startDate).toLocaleDateString()} and
                make {formData.schedule.totalPayments} payments.
              </p>
            </div>
            <Button onClick={onCreateStream} disabled={isCreating} size="lg" className="w-full max-w-md">
              {isCreating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating Stream...
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Create Payment Stream
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
