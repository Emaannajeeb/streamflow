"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useState, useCallback } from "react"
import { RecipientStep } from "@/components/wizard-steps/recipient-step"
import { TokenStep } from "@/components/wizard-steps/token-step"
import { AmountStep } from "@/components/wizard-steps/amount-step"
import { ScheduleStep } from "@/components/wizard-steps/schedule-step"
import { ReviewStep } from "@/components/wizard-steps/review-step"
import { SuccessStep } from "@/components/wizard-steps/success-step"
import { ChevronLeft, ChevronRight, Save } from "lucide-react"

export interface StreamFormData {
  recipient: {
    address: string
    name: string
    isValid: boolean
  }
  token: {
    symbol: string
    balance: number
    usdPrice: number
  }
  amount: {
    perPayment: number
    totalAmount: number
    usdValue: number
  }
  schedule: {
    frequency: string
    startDate: string
    endDate: string
    duration: number
    totalPayments: number
  }
  advanced: {
    description: string
    saveAsTemplate: boolean
    templateName: string
    gasEstimate: number
  }
}

const initialFormData: StreamFormData = {
  recipient: {
    address: "",
    name: "",
    isValid: false,
  },
  token: {
    symbol: "SOL",
    balance: 12.45,
    usdPrice: 98.45,
  },
  amount: {
    perPayment: 0,
    totalAmount: 0,
    usdValue: 0,
  },
  schedule: {
    frequency: "daily",
    startDate: "",
    endDate: "",
    duration: 30,
    totalPayments: 0,
  },
  advanced: {
    description: "",
    saveAsTemplate: false,
    templateName: "",
    gasEstimate: 0.025,
  },
}

const steps = [
  { id: 1, title: "Recipient", description: "Enter recipient wallet address" },
  { id: 2, title: "Token", description: "Select token and check balance" },
  { id: 3, title: "Amount", description: "Set payment amounts" },
  { id: 4, title: "Schedule", description: "Configure payment schedule" },
  { id: 5, title: "Review", description: "Review and confirm details" },
  { id: 6, title: "Success", description: "Stream created successfully" },
]

export function StreamCreationWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<StreamFormData>(initialFormData)
  const [isCreating, setIsCreating] = useState(false)

  const updateFormData = useCallback((section: keyof StreamFormData, data: any) => {
    setFormData((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }))
  }, [])

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.recipient.address && formData.recipient.isValid
      case 2:
        return formData.token.symbol && formData.token.balance > 0
      case 3:
        return formData.amount.perPayment > 0 && formData.amount.totalAmount > 0
      case 4:
        return formData.schedule.startDate && formData.schedule.endDate && formData.schedule.totalPayments > 0
      case 5:
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    if (canProceed() && currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleCreateStream = async () => {
    setIsCreating(true)
    try {
      // Simulate stream creation
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setCurrentStep(6) // Move to success step
    } catch (error) {
      console.error("Failed to create stream:", error)
    } finally {
      setIsCreating(false)
    }
  }

  const saveAsTemplate = () => {
    console.log("Saving as template:", formData)
    // Implement template saving logic
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <RecipientStep data={formData.recipient} onUpdate={(data) => updateFormData("recipient", data)} />
      case 2:
        return <TokenStep data={formData.token} onUpdate={(data) => updateFormData("token", data)} />
      case 3:
        return (
          <AmountStep
            data={formData.amount}
            token={formData.token}
            onUpdate={(data) => updateFormData("amount", data)}
          />
        )
      case 4:
        return (
          <ScheduleStep
            data={formData.schedule}
            amount={formData.amount}
            onUpdate={(data) => updateFormData("schedule", data)}
          />
        )
      case 5:
        return (
          <ReviewStep
            formData={formData}
            onUpdate={(section, data) => updateFormData(section, data)}
            onCreateStream={handleCreateStream}
            isCreating={isCreating}
          />
        )
      case 6:
        return <SuccessStep formData={formData} />
      default:
        return null
    }
  }

  if (currentStep === 6) {
    return renderStep()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Progress Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Step {currentStep} of {steps.length - 1}
                <Badge variant="outline">{steps[currentStep - 1]?.title}</Badge>
              </CardTitle>
              <CardDescription>{steps[currentStep - 1]?.description}</CardDescription>
            </div>
            {formData.advanced.saveAsTemplate && (
              <Button variant="outline" onClick={saveAsTemplate} className="flex items-center gap-2 bg-transparent">
                <Save className="h-4 w-4" />
                Save Template
              </Button>
            )}
          </div>
          <div className="space-y-2">
            <Progress value={(currentStep / (steps.length - 1)) * 100} className="h-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              {steps.slice(0, -1).map((step) => (
                <span key={step.id} className={`${step.id <= currentStep ? "text-primary font-medium" : ""}`}>
                  {step.title}
                </span>
              ))}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Step Content */}
      <div className="min-h-[500px]">{renderStep()}</div>

      {/* Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of {steps.length - 1}
              </span>
            </div>
            {currentStep < 5 ? (
              <Button onClick={handleNext} disabled={!canProceed()} className="flex items-center gap-2">
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                onClick={handleCreateStream}
                disabled={!canProceed() || isCreating}
                className="flex items-center gap-2"
              >
                {isCreating ? "Creating..." : "Create Stream"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
