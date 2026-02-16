"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

interface Stream {
  id: string
  recipient: string
  recipientName?: string
  amount: string
  token: string
  status: string
  frequency: string
  description?: string
}

interface StreamModifyDialogProps {
  stream: Stream
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (updatedStream: Stream) => void
}

export function StreamModifyDialog({ stream, open, onOpenChange, onSave }: StreamModifyDialogProps) {
  const [formData, setFormData] = useState({
    recipientName: stream.recipientName || "",
    amount: stream.amount.split(" ")[0],
    frequency: stream.frequency,
    description: stream.description || "",
  })

  const handleSave = () => {
    const updatedStream = {
      ...stream,
      recipientName: formData.recipientName,
      amount: `${formData.amount} ${stream.token}`,
      frequency: formData.frequency,
      description: formData.description,
    }
    onSave(updatedStream)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl">Modify Stream</DialogTitle>
          <DialogDescription className="text-sm">
            Update the stream parameters. Changes will take effect on the next payment.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="recipientName" className="text-sm font-medium">
              Recipient Name
            </Label>
            <Input
              id="recipientName"
              value={formData.recipientName}
              onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
              placeholder="Enter recipient name"
              className="text-base" // Prevents zoom on iOS
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="amount" className="text-sm font-medium">
              Amount per Payment
            </Label>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0.00"
                className="flex-1 text-base"
              />
              <div className="flex items-center justify-center px-3 py-2 border rounded-md bg-muted min-w-[60px]">
                <span className="text-sm font-medium">{stream.token}</span>
              </div>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="frequency" className="text-sm font-medium">
              Payment Frequency
            </Label>
            <Select
              value={formData.frequency}
              onValueChange={(value) => setFormData({ ...formData, frequency: value })}
            >
              <SelectTrigger className="text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Daily">Daily</SelectItem>
                <SelectItem value="Weekly">Weekly</SelectItem>
                <SelectItem value="Bi-weekly">Bi-weekly</SelectItem>
                <SelectItem value="Monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Description
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Optional description for this stream"
              rows={3}
              className="text-base resize-none"
            />
          </div>
        </div>
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="bg-transparent">
            Cancel
          </Button>
          <Button onClick={handleSave} className="w-full sm:w-auto">
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
