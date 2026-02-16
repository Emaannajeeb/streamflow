"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, MoreHorizontal, Play, Pause, Square, Eye } from "lucide-react"
import { useState } from "react"
import { useIsMobile } from "@/hooks/use-mobile"

interface Stream {
  id: string
  recipient: string
  amount: string
  token: string
  status: "active" | "paused" | "completed" | "failed"
  progress: number
  nextPayment: string
  totalPaid: string
}

const mockStreams: Stream[] = [
  {
    id: "1",
    recipient: "7xKX...gAsU",
    amount: "100 SOL",
    token: "SOL",
    status: "active",
    progress: 65,
    nextPayment: "2h 15m",
    totalPaid: "65 SOL",
  },
  {
    id: "2",
    recipient: "9mWs...kLpQ",
    amount: "500 USDC",
    token: "USDC",
    status: "active",
    progress: 30,
    nextPayment: "1d 8h",
    totalPaid: "150 USDC",
  },
  {
    id: "3",
    recipient: "4nRt...vBxM",
    amount: "50 SOL",
    token: "SOL",
    status: "completed",
    progress: 100,
    nextPayment: "-",
    totalPaid: "50 SOL",
  },
  {
    id: "4",
    recipient: "2kLp...xMnQ",
    amount: "200 USDC",
    token: "USDC",
    status: "paused",
    progress: 45,
    nextPayment: "Paused",
    totalPaid: "90 USDC",
  },
]

export function EnhancedStreamsTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [streams] = useState<Stream[]>(mockStreams)
  const isMobile = useIsMobile()

  const filteredStreams = streams.filter((stream) => {
    const matchesSearch = stream.recipient.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || stream.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "paused":
        return "secondary"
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

  return (
    <Card>
      <CardHeader>
        <CardTitle>Stream Management</CardTitle>
        <CardDescription>Monitor and manage your payment streams</CardDescription>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search streams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {isMobile ? (
          <div className="space-y-3">
            {filteredStreams.map((stream) => (
              <Card key={stream.id} className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{stream.recipient}</p>
                      <p className="text-xs text-muted-foreground">{stream.amount}</p>
                    </div>
                    <Badge variant={getStatusColor(stream.status)} className="flex items-center gap-1 text-xs">
                      {getStatusIcon(stream.status)}
                      {stream.status}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span>Progress</span>
                      <span>{stream.progress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${stream.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-muted-foreground">Total Paid</p>
                      <p className="font-medium">{stream.totalPaid}</p>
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
                    <Button size="sm" variant="ghost" className="px-2">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredStreams.map((stream) => (
              <div
                key={stream.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-medium">{stream.recipient}</p>
                    <p className="text-sm text-muted-foreground">{stream.amount}</p>
                  </div>
                  <div className="w-32">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span>Progress</span>
                      <span>{stream.progress}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${stream.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium">{stream.totalPaid}</p>
                    <p className="text-xs text-muted-foreground">Total paid</p>
                  </div>
                  <Badge variant={getStatusColor(stream.status)} className="flex items-center gap-1">
                    {getStatusIcon(stream.status)}
                    {stream.status}
                  </Badge>
                  <div className="text-right">
                    <p className="text-sm font-medium">{stream.nextPayment}</p>
                    <p className="text-xs text-muted-foreground">Next payment</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
