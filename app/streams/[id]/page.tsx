"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StreamTransactionHistory } from "@/components/stream-transaction-history"
import { StreamModifyDialog } from "@/components/stream-modify-dialog"
import { ArrowLeft, Play, Pause, Edit, Copy, ExternalLink, Calendar, Clock, DollarSign, Activity } from "lucide-react"
import { useState } from "react"
import { useParams, useRouter } from "next/navigation"

// Mock stream data - in real app, fetch based on ID
const mockStream = {
  id: "1",
  recipient: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  recipientName: "Alice Johnson",
  amount: "100 SOL",
  token: "SOL",
  status: "active" as const,
  progress: 65,
  nextPayment: "2h 15m",
  totalPaid: "65 SOL",
  startDate: "2024-01-15",
  endDate: "2024-06-15",
  frequency: "Daily",
  transactionCount: 65,
  createdAt: "2024-01-15T10:00:00Z",
  streamflowId: "SF_123456789",
  description: "Monthly salary payment for Alice Johnson",
  gasFeePaid: "0.025 SOL",
  remainingAmount: "35 SOL",
}

export default function StreamDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [stream] = useState(mockStream)
  const [showModifyDialog, setShowModifyDialog] = useState(false)

  const handleAction = (action: string) => {
    console.log(`${action} stream ${stream.id}`)
    // Implement actual actions here
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // Show toast notification
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex flex-1 flex-col gap-6 p-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-balance">Stream Details</h1>
                <p className="text-muted-foreground">
                  {stream.recipientName || `${stream.recipient.slice(0, 8)}...${stream.recipient.slice(-8)}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="default" className="flex items-center gap-1">
                <Activity className="h-3 w-3" />
                {stream.status}
              </Badge>
              <Button variant="outline" onClick={() => setShowModifyDialog(true)} className="bg-transparent">
                <Edit className="h-4 w-4 mr-2" />
                Modify
              </Button>
              {stream.status === "active" && (
                <Button variant="outline" onClick={() => handleAction("pause")} className="bg-transparent">
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </Button>
              )}
              {stream.status === "paused" && (
                <Button variant="outline" onClick={() => handleAction("resume")} className="bg-transparent">
                  <Play className="h-4 w-4 mr-2" />
                  Resume
                </Button>
              )}
            </div>
          </div>

          {/* Overview Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Amount</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stream.amount}</div>
                <p className="text-xs text-muted-foreground">Original stream amount</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Paid</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stream.totalPaid}</div>
                <p className="text-xs text-muted-foreground">{stream.transactionCount} transactions</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Remaining</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stream.remainingAmount}</div>
                <p className="text-xs text-muted-foreground">Next: {stream.nextPayment}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Progress</CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stream.progress}%</div>
                <Progress value={stream.progress} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Stream Information */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Stream Information</CardTitle>
                  <CardDescription>Details about this payment stream</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Recipient Address</p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="text-sm font-mono">{stream.recipient.slice(0, 20)}...</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(stream.recipient)}
                          className="h-6 w-6 p-0"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Streamflow ID</p>
                      <p className="text-sm font-mono mt-1">{stream.streamflowId}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Start Date</p>
                      <p className="text-sm mt-1">{new Date(stream.startDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">End Date</p>
                      <p className="text-sm mt-1">{new Date(stream.endDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Frequency</p>
                      <p className="text-sm mt-1">{stream.frequency}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Gas Fees Paid</p>
                      <p className="text-sm mt-1">{stream.gasFeePaid}</p>
                    </div>
                  </div>
                  {stream.description && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Description</p>
                      <p className="text-sm mt-1">{stream.description}</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Tabs defaultValue="transactions" className="w-full">
                <TabsList>
                  <TabsTrigger value="transactions">Transaction History</TabsTrigger>
                  <TabsTrigger value="analytics">Analytics</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                <TabsContent value="transactions">
                  <StreamTransactionHistory streamId={stream.id} />
                </TabsContent>
                <TabsContent value="analytics">
                  <Card>
                    <CardHeader>
                      <CardTitle>Stream Analytics</CardTitle>
                      <CardDescription>Performance metrics and insights</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">Analytics charts and metrics will be displayed here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="settings">
                  <Card>
                    <CardHeader>
                      <CardTitle>Stream Settings</CardTitle>
                      <CardDescription>Configure stream parameters</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">Stream configuration options will be displayed here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button className="w-full justify-start bg-transparent" variant="outline" className="bg-transparent">
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Stream Link
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline" className="bg-transparent">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View on Explorer
                  </Button>
                  <Button className="w-full justify-start bg-transparent" variant="outline" className="bg-transparent">
                    <Activity className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </SidebarInset>

      <StreamModifyDialog
        stream={stream}
        open={showModifyDialog}
        onOpenChange={setShowModifyDialog}
        onSave={(updatedStream) => {
          console.log("Updated stream:", updatedStream)
          setShowModifyDialog(false)
        }}
      />
    </SidebarProvider>
  )
}
