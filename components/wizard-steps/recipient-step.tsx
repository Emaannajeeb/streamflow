"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle, XCircle, Search, BookOpen } from "lucide-react"
import { useState, useEffect } from "react"

interface RecipientData {
  address: string
  name: string
  isValid: boolean
}

interface RecipientStepProps {
  data: RecipientData
  onUpdate: (data: Partial<RecipientData>) => void
}

// Mock address book
const mockAddressBook = [
  { name: "Alice Johnson", address: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU" },
  { name: "Bob Smith", address: "9mWsKLpQxMnRtVbxCkUvQpNrTyHjFgLmPqAzBcDeFgHi" },
  { name: "Carol Davis", address: "4nRtvBxMcVwYzLpQrHjFgKmNqAzBcDeFgHiJkLmNoPqR" },
]

export function RecipientStep({ data, onUpdate }: RecipientStepProps) {
  const [showAddressBook, setShowAddressBook] = useState(false)
  const [validationMessage, setValidationMessage] = useState("")

  const validateSolanaAddress = (address: string) => {
    // Basic Solana address validation (44 characters, base58)
    const solanaAddressRegex = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/
    return solanaAddressRegex.test(address)
  }

  useEffect(() => {
    if (data.address) {
      const isValid = validateSolanaAddress(data.address)
      onUpdate({ isValid })

      if (isValid) {
        setValidationMessage("Valid Solana address")
      } else {
        setValidationMessage("Invalid Solana address format")
      }
    } else {
      setValidationMessage("")
      onUpdate({ isValid: false })
    }
  }, [data.address]) // Removed onUpdate from dependency array to prevent infinite loop

  const handleAddressChange = (address: string) => {
    onUpdate({ address })
  }

  const handleNameChange = (name: string) => {
    onUpdate({ name })
  }

  const selectFromAddressBook = (contact: { name: string; address: string }) => {
    onUpdate({ address: contact.address, name: contact.name })
    setShowAddressBook(false)
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Search className="h-4 w-4 sm:h-5 sm:w-5" />
            Recipient Information
          </CardTitle>
          <CardDescription className="text-sm">
            Enter the wallet address of the recipient who will receive the streamed payments
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="recipient-address" className="text-sm font-medium">
              Recipient Wallet Address *
            </Label>
            <div className="relative">
              <Input
                id="recipient-address"
                placeholder="Enter Solana wallet address"
                value={data.address}
                onChange={(e) => handleAddressChange(e.target.value)}
                className={`pr-10 text-base ${data.address ? (data.isValid ? "border-green-500" : "border-red-500") : ""}`}
              />
              {data.address && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  {data.isValid ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                </div>
              )}
            </div>
            {validationMessage && (
              <Alert className={data.isValid ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
                <AlertDescription className={`text-sm ${data.isValid ? "text-green-700" : "text-red-700"}`}>
                  {validationMessage}
                </AlertDescription>
              </Alert>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="recipient-name" className="text-sm font-medium">
              Recipient Name (Optional)
            </Label>
            <Input
              id="recipient-name"
              placeholder="Enter a friendly name for this recipient"
              value={data.name}
              onChange={(e) => handleNameChange(e.target.value)}
              className="text-base"
            />
            <p className="text-xs text-muted-foreground">
              This name will help you identify the recipient in your stream list
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setShowAddressBook(!showAddressBook)}
              className="flex items-center gap-2 bg-transparent w-full sm:w-auto"
            >
              <BookOpen className="h-4 w-4" />
              {showAddressBook ? "Hide" : "Show"} Address Book
            </Button>
            {data.isValid && (
              <Badge variant="default" className="flex items-center gap-1 w-fit">
                <CheckCircle className="h-3 w-3" />
                Valid Address
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {showAddressBook && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Address Book</CardTitle>
            <CardDescription className="text-sm">Select from your saved recipients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockAddressBook.map((contact, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors gap-2"
                  onClick={() => selectFromAddressBook(contact)}
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-sm sm:text-base">{contact.name}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground font-mono break-all">
                      {contact.address.slice(0, 16)}...{contact.address.slice(-16)}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full sm:w-auto">
                    Select
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-5 w-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold mt-0.5">
              i
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-blue-900">Security Reminder</p>
              <p className="text-xs text-blue-700">
                Always double-check the recipient address before creating a stream. Transactions on the blockchain are
                irreversible, and sending to an incorrect address will result in permanent loss of funds.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
