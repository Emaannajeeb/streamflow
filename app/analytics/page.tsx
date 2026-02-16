"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Clock,
  Activity,
  Download,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

const paymentFlowData = [
  { month: "Jan", sent: 12400, received: 8200, volume: 20600 },
  { month: "Feb", sent: 15600, received: 9800, volume: 25400 },
  { month: "Mar", sent: 18200, received: 11200, volume: 29400 },
  { month: "Apr", sent: 16800, received: 10600, volume: 27400 },
  { month: "May", sent: 21200, received: 13400, volume: 34600 },
  { month: "Jun", sent: 19600, received: 12800, volume: 32400 },
]

const tokenDistribution = [
  { name: "SOL", value: 45, amount: 15420.5, color: "#8B5CF6" },
  { name: "USDC", value: 35, amount: 12350.75, color: "#10B981" },
  { name: "BONK", value: 20, amount: 8750.25, color: "#F59E0B" },
]

const streamPerformance = [
  { name: "Active", count: 24, percentage: 68 },
  { name: "Completed", count: 18, percentage: 51 },
  { name: "Paused", count: 3, percentage: 9 },
  { name: "Failed", count: 2, percentage: 6 },
]

const topRecipients = [
  { name: "Alice Johnson", amount: 5420.5, streams: 3, growth: 12.5 },
  { name: "Bob Smith", amount: 4750.0, streams: 2, growth: -2.1 },
  { name: "Carol Davis", amount: 3200.75, streams: 1, growth: 8.3 },
  { name: "David Wilson", amount: 2850.25, streams: 2, growth: 15.7 },
  { name: "Eva Brown", amount: 2100.0, streams: 1, growth: 5.2 },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6m")
  const [selectedMetric, setSelectedMetric] = useState("volume")

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-start">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Comprehensive insights into your payment streaming activity
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-full sm:w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">1 Month</SelectItem>
              <SelectItem value="3m">3 Months</SelectItem>
              <SelectItem value="6m">6 Months</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="text-sm bg-transparent">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Total Volume</CardTitle>
            <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-2xl font-bold">$169,400</div>
            <div className="flex items-center text-xs text-green-600">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +12.5% from last period
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Active Streams</CardTitle>
            <Activity className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-2xl font-bold">24</div>
            <div className="flex items-center text-xs text-green-600">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +3 from last month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Recipients</CardTitle>
            <Users className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-2xl font-bold">47</div>
            <div className="flex items-center text-xs text-green-600">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +8 new this month
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xs sm:text-sm font-medium">Avg Stream Duration</CardTitle>
            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-2xl font-bold">28d</div>
            <div className="flex items-center text-xs text-red-600">
              <ArrowDownRight className="h-3 w-3 mr-1" />
              -2d from last period
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4 sm:space-y-6">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 text-xs sm:text-sm">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="streams">Streams</TabsTrigger>
          <TabsTrigger value="recipients">Recipients</TabsTrigger>
          <TabsTrigger value="tokens">Tokens</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 sm:space-y-6">
          {/* Payment Flow Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Payment Flow Trends</CardTitle>
              <CardDescription className="text-sm">Monthly payment volume and distribution over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 sm:h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={paymentFlowData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, ""]} />
                    <Area type="monotone" dataKey="volume" stackId="1" stroke="#8B5CF6" fill="url(#colorVolume)" />
                    <defs>
                      <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Token Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg sm:text-xl">Token Distribution</CardTitle>
                <CardDescription className="text-sm">Breakdown of payments by token type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-48 sm:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={tokenDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {tokenDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, "Share"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  {tokenDistribution.map((token) => (
                    <div key={token.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: token.color }} />
                        <span className="font-medium text-sm">{token.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-sm">${token.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">{token.value}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stream Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Stream Performance</CardTitle>
                <CardDescription>Status breakdown of all streams</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {streamPerformance.map((status) => (
                  <div key={status.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{status.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{status.count}</span>
                        <Badge
                          variant={
                            status.name === "Active"
                              ? "default"
                              : status.name === "Completed"
                                ? "secondary"
                                : status.name === "Paused"
                                  ? "outline"
                                  : "destructive"
                          }
                        >
                          {status.percentage}%
                        </Badge>
                      </div>
                    </div>
                    <Progress value={status.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recipients" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Recipients</CardTitle>
              <CardDescription>Recipients by total payment volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topRecipients.map((recipient, index) => (
                  <div key={recipient.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-green-600 flex items-center justify-center text-white font-semibold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-semibold">{recipient.name}</div>
                        <div className="text-sm text-muted-foreground">{recipient.streams} active streams</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">${recipient.amount.toLocaleString()}</div>
                      <div
                        className={`text-sm flex items-center ${recipient.growth > 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {recipient.growth > 0 ? (
                          <TrendingUp className="h-3 w-3 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 mr-1" />
                        )}
                        {Math.abs(recipient.growth)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="streams" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Stream Analytics</CardTitle>
              <CardDescription>Detailed performance metrics for your payment streams</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={paymentFlowData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, ""]} />
                    <Bar dataKey="sent" fill="#8B5CF6" name="Sent" />
                    <Bar dataKey="received" fill="#10B981" name="Received" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tokens" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tokenDistribution.map((token) => (
              <Card key={token.name}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: token.color }} />
                    {token.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-2">${token.amount.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground mb-4">{token.value}% of total volume</div>
                  <Progress value={token.value} className="h-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
