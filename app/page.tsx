"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useWallet } from "@/components/wallet-provider"
import { PriceTicker } from "@/components/price-ticker"
import { PaymentTimeline } from "@/components/payment-timeline"
import { AnalyticsChart } from "@/components/analytics-chart"
import { EnhancedStreamsTable } from "@/components/enhanced-streams-table"
import { DollarSign, Activity, Clock, Plus, ArrowUpRight, TrendingUp, Users, Zap } from "lucide-react"

export default function DashboardPage() {
  const { connected, publicKey, balance } = useWallet()

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex flex-1 flex-col gap-4 sm:gap-6 p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-balance">Welcome to StreamFlow</h1>
              <p className="text-sm sm:text-base text-muted-foreground">
                {connected
                  ? `Connected: ${publicKey?.slice(0, 8)}...${publicKey?.slice(-8)}`
                  : "Connect your wallet to get started"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {connected && (
                <>
                  <Badge variant="secondary" className="flex items-center gap-1 text-xs sm:text-sm">
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                    {balance} SOL
                  </Badge>
                  <Button className="flex items-center gap-2 text-sm">
                    <Plus className="h-4 w-4" />
                    <span className="hidden sm:inline">New Stream</span>
                    <span className="sm:hidden">New</span>
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Price Ticker */}
          <PriceTicker />

          <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium">Total Streamed</CardTitle>
                <DollarSign className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-lg sm:text-2xl font-bold">$45,231.89</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+20.1%</span> from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium">Active Streams</CardTitle>
                <Activity className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-lg sm:text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+2</span> new this week
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium">Total Recipients</CardTitle>
                <Users className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-lg sm:text-2xl font-bold">28</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+4</span> this month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-xs sm:text-sm font-medium">Success Rate</CardTitle>
                <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-lg sm:text-2xl font-bold">98.5%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">+0.5%</span> improvement
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            <AnalyticsChart />
            <PaymentTimeline />
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
                Quick Actions
              </CardTitle>
              <CardDescription className="text-sm">Get started with common tasks</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2 sm:gap-3 grid-cols-2 sm:flex sm:flex-wrap">
              <Button className="flex items-center gap-2 text-xs sm:text-sm">
                <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Create New Stream</span>
                <span className="sm:hidden">Create</span>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent text-xs sm:text-sm">
                <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Import Recipients</span>
                <span className="sm:hidden">Import</span>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent text-xs sm:text-sm">
                <Activity className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">View Analytics</span>
                <span className="sm:hidden">Analytics</span>
              </Button>
              <Button variant="outline" className="flex items-center gap-2 bg-transparent text-xs sm:text-sm">
                <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Schedule Payment</span>
                <span className="sm:hidden">Schedule</span>
              </Button>
            </CardContent>
          </Card>

          {/* Enhanced Streams Management */}
          <EnhancedStreamsTable />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
