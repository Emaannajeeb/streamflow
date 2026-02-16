"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, Trash2, Download, X } from "lucide-react"

interface StreamBulkActionsProps {
  selectedCount: number
  onClearSelection: () => void
}

export function StreamBulkActions({ selectedCount, onClearSelection }: StreamBulkActionsProps) {
  const handleBulkAction = (action: string) => {
    console.log(`Bulk ${action} for ${selectedCount} streams`)
    // Implement actual bulk actions here
  }

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedCount} selected
            </Badge>
            <span className="text-sm text-muted-foreground">Bulk Actions:</span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={() => handleBulkAction("pause")} className="bg-transparent">
              <Pause className="h-3 w-3 mr-1" />
              Pause All
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleBulkAction("resume")} className="bg-transparent">
              <Play className="h-3 w-3 mr-1" />
              Resume All
            </Button>
            <Button size="sm" variant="outline" onClick={() => handleBulkAction("export")} className="bg-transparent">
              <Download className="h-3 w-3 mr-1" />
              Export
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleBulkAction("cancel")}
              className="text-destructive hover:text-destructive bg-transparent"
            >
              <Trash2 className="h-3 w-3 mr-1" />
              Cancel All
            </Button>
            <Button size="sm" variant="ghost" onClick={onClearSelection}>
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
