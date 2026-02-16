"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { StreamCard } from "@/components/stream-card"
import { StreamBulkActions } from "@/components/stream-bulk-actions"
import { Search, Plus, Download, Upload } from "lucide-react"
import { useState } from "react"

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

const mockStreams: Stream[] = [
  {
    id: "1",
    recipient: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    recipientName: "Alice Johnson",
    amount: "100 SOL",
    token: "SOL",
    status: "active",
    progress: 65,
    nextPayment: "2h 15m",
    totalPaid: "65 SOL",
    startDate: "2024-01-15",
    endDate: "2024-06-15",
    frequency: "Daily",
    transactionCount: 65,
  },
  {
    id: "2",
    recipient: "9mWsKLpQxMnRtVbxCkUvQpNrTyHjFgLmPqAzBcDeFgHi",
    recipientName: "Bob Smith",
    amount: "500 USDC",
    token: "USDC",
    status: "active",
    progress: 30,
    nextPayment: "1d 8h",
    totalPaid: "150 USDC",
    startDate: "2024-02-01",
    endDate: "2024-08-01",
    frequency: "Weekly",
    transactionCount: 12,
  },
  {
    id: "3",
    recipient: "4nRtvBxMcVwYzLpQrHjFgKmNqAzBcDeFgHiJkLmNoPqR",
    recipientName: "Carol Davis",
    amount: "50 SOL",
    token: "SOL",
    status: "completed",
    progress: 100,
    nextPayment: "-",
    totalPaid: "50 SOL",
    startDate: "2023-12-01",
    endDate: "2024-01-01",
    frequency: "Daily",
    transactionCount: 31,
  },
  {
    id: "4",
    recipient: "2kLpxMnQrTyHjFgKmNqAzBcDeFgHiJkLmNoPqRsVwXyZ",
    amount: "200 USDC",
    token: "USDC",
    status: "paused",
    progress: 45,
    nextPayment: "Paused",
    totalPaid: "90 USDC",
    startDate: "2024-01-20",
    endDate: "2024-07-20",
    frequency: "Bi-weekly",
    transactionCount: 6,
  },
  {
    id: "5",
    recipient: "8pQrTyHjFgKmNqAzBcDeFgHiJkLmNoPqRsVwXyZaBcDe",
    amount: "75 SOL",
    token: "SOL",
    status: "scheduled",
    progress: 0,
    nextPayment: "3d 12h",
    totalPaid: "0 SOL",
    startDate: "2024-03-01",
    endDate: "2024-09-01",
    frequency: "Monthly",
    transactionCount: 0,
  },
]

export default function StreamsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [tokenFilter, setTokenFilter] = useState("all")
  const [selectedStreams, setSelectedStreams] = useState<string[]>([])
  const [streams] = useState<Stream[]>(mockStreams)

  const filteredStreams = streams.filter((stream) => {
    const matchesSearch =
      stream.recipient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stream.recipientName?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || stream.status === statusFilter
    const matchesToken = tokenFilter === "all" || stream.token === tokenFilter
    return matchesSearch && matchesStatus && matchesToken
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedStreams(filteredStreams.map((stream) => stream.id))
    } else {
      setSelectedStreams([])
    }
  }

  const handleSelectStream = (streamId: string, checked: boolean) => {
    if (checked) {
      setSelectedStreams([...selectedStreams, streamId])
    } else {
      setSelectedStreams(selectedStreams.filter((id) => id !== streamId))
    }
  }

  const getStreamsByStatus = (status: string) => {
    return streams.filter((stream) => stream.status === status)
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-balance">Stream Management</h1>
              <p className="text-sm sm:text-base text-muted-foreground">Monitor and control your payment streams</p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <Button variant="outline" className="flex items-center gap-2 bg-transparent text-sm">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent text-sm">
                <Upload className="h-4 w-4" />
                Import
              </Button>
              <Button className="flex items-center gap-2 text-sm">
                <Plus className="h-4 w-4" />
                New Stream
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            <Card>
              <CardContent className="p-3 sm:p-4">
                <div className="text-lg sm:text-2xl font-bold text-green-600">
                  {getStreamsByStatus("active").length}
                </div>
                <p className="text-xs text-muted-foreground">Active Streams</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 sm:p-4">
                <div className="text-lg sm:text-2xl font-bold text-yellow-600">
                  {getStreamsByStatus("paused").length}
                </div>
                <p className="text-xs text-muted-foreground">Paused Streams</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 sm:p-4">
                <div className="text-lg sm:text-2xl font-bold text-blue-600">
                  {getStreamsByStatus("scheduled").length}
                </div>
                <p className="text-xs text-muted-foreground">Scheduled</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 sm:p-4">
                <div className="text-lg sm:text-2xl font-bold text-gray-600">
                  {getStreamsByStatus("completed").length}
                </div>
                <p className="text-xs text-muted-foreground">Completed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 sm:p-4">
                <div className="text-lg sm:text-2xl font-bold text-red-600">{getStreamsByStatus("failed").length}</div>
                <p className="text-xs text-muted-foreground">Failed</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by recipient or name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-2">
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-[150px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="paused">Paused</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={tokenFilter} onValueChange={setTokenFilter}>
                    <SelectTrigger className="w-full sm:w-[120px]">
                      <SelectValue placeholder="Token" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tokens</SelectItem>
                      <SelectItem value="SOL">SOL</SelectItem>
                      <SelectItem value="USDC">USDC</SelectItem>
                      <SelectItem value="BONK">BONK</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bulk Actions */}
          {selectedStreams.length > 0 && (
            <StreamBulkActions selectedCount={selectedStreams.length} onClearSelection={() => setSelectedStreams([])} />
          )}

          {/* Streams Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 sm:grid-cols-6 text-xs sm:text-sm">
              <TabsTrigger value="all" className="text-xs sm:text-sm">
                All ({filteredStreams.length})
              </TabsTrigger>
              <TabsTrigger value="active" className="text-xs sm:text-sm">
                Active ({getStreamsByStatus("active").length})
              </TabsTrigger>
              <TabsTrigger value="paused" className="text-xs sm:text-sm">
                Paused ({getStreamsByStatus("paused").length})
              </TabsTrigger>
              <TabsTrigger value="scheduled" className="text-xs sm:text-sm">
                Scheduled ({getStreamsByStatus("scheduled").length})
              </TabsTrigger>
              <TabsTrigger value="completed" className="text-xs sm:text-sm">
                Completed ({getStreamsByStatus("completed").length})
              </TabsTrigger>
              <TabsTrigger value="failed" className="text-xs sm:text-sm">
                Failed ({getStreamsByStatus("failed").length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <div className="flex items-center gap-2 p-3 sm:p-4 border rounded-lg bg-muted/20">
                <Checkbox
                  checked={selectedStreams.length === filteredStreams.length && filteredStreams.length > 0}
                  onCheckedChange={handleSelectAll}
                />
                <span className="text-sm font-medium">Select All ({filteredStreams.length} streams)</span>
              </div>
              <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {filteredStreams.map((stream) => (
                  <StreamCard
                    key={stream.id}
                    stream={stream}
                    isSelected={selectedStreams.includes(stream.id)}
                    onSelect={(checked) => handleSelectStream(stream.id, checked)}
                  />
                ))}
              </div>
            </TabsContent>

            {["active", "paused", "scheduled", "completed", "failed"].map((status) => (
              <TabsContent key={status} value={status} className="space-y-4">
                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {getStreamsByStatus(status).map((stream) => (
                    <StreamCard
                      key={stream.id}
                      stream={stream}
                      isSelected={selectedStreams.includes(stream.id)}
                      onSelect={(checked) => handleSelectStream(stream.id, checked)}
                    />
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
