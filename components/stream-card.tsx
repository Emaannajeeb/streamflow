"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Play, Pause, Square, MoreHorizontal, Eye, Edit, Trash2, Copy } from "lucide-react"

interface Stream {
  id: string
  recipient: string
  recipientName?: string
  amount: string
  token: string
  status: "active" | "paused" | "completed" | "failed" | "scheduled"
  progress: number
  nextPayment: string
  totalPaid: string
  startDate: string
  endDate: string
  frequency: string
  transactionCount: number
}

interface StreamCardProps {
  stream: Stream
  isSelected: boolean
  onSelect: (checked: boolean) => void
}

export function StreamCard({ stream, isSelected, onSelect }: StreamCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "paused":
        return "secondary"
      case "scheduled":
        return "outline"
      case "completed":
        return "outline"
      case "failed":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Play className="h-3 w-3" />
      case "paused":
        return <Pause className="h-3 w-3" />
      case "completed":
        return <Square className="h-3 w-3" />
      default:
        return null
    }
  }

  const handleAction = (action: string) => {
    console.log(`${action} stream ${stream.id}`)
    // Implement actual actions here
  }

  return (
    <Card className={`transition-all duration-200 hover:shadow-md ${isSelected ? "ring-2 ring-primary" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Checkbox checked={isSelected} onCheckedChange={onSelect} />
            <div className="flex-1">
              <p className="font-medium text-sm">
                {stream.recipientName || `${stream.recipient.slice(0, 8)}...${stream.recipient.slice(-8)}`}
              </p>
              <p className="text-xs text-muted-foreground">{stream.recipient.slice(0, 16)}...</p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleAction("view")}>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction("edit")}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Stream
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleAction("copy")}>
                <Copy className="h-4 w-4 mr-2" />
                Copy Address
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {stream.status === "active" && (
                <DropdownMenuItem onClick={() => handleAction("pause")}>
                  <Pause className="h-4 w-4 mr-2" />
                  Pause Stream
                </DropdownMenuItem>
              )}
              {stream.status === "paused" && (
                <DropdownMenuItem onClick={() => handleAction("resume")}>
                  <Play className="h-4 w-4 mr-2" />
                  Resume Stream
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => handleAction("cancel")} className="text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Cancel Stream
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold">{stream.amount}</p>
            <p className="text-xs text-muted-foreground">Total Amount</p>
          </div>
          <Badge variant={getStatusColor(stream.status)} className="flex items-center gap-1">
            {getStatusIcon(stream.status)}
            {stream.status}
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span>Progress</span>
            <span>{stream.progress}%</span>
          </div>
          <Progress value={stream.progress} className="h-2" />
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Paid: {stream.totalPaid}</span>
            <span>{stream.transactionCount} payments</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-muted-foreground">Frequency</p>
            <p className="font-medium">{stream.frequency}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Next Payment</p>
            <p className="font-medium">{stream.nextPayment}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="flex-1 bg-transparent">
            <Eye className="h-3 w-3 mr-1" />
            View
          </Button>
          {stream.status === "active" && (
            <Button size="sm" variant="outline" onClick={() => handleAction("pause")} className="bg-transparent">
              <Pause className="h-3 w-3" />
            </Button>
          )}
          {stream.status === "paused" && (
            <Button size="sm" variant="outline" onClick={() => handleAction("resume")} className="bg-transparent">
              <Play className="h-3 w-3" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
