"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const chartData = [
  { month: "Jan", streamed: 2400, received: 2200 },
  { month: "Feb", streamed: 1398, received: 1300 },
  { month: "Mar", streamed: 9800, received: 9200 },
  { month: "Apr", streamed: 3908, received: 3700 },
  { month: "May", streamed: 4800, received: 4600 },
  { month: "Jun", streamed: 3800, received: 3500 },
  { month: "Jul", streamed: 4300, received: 4100 },
]

const chartConfig = {
  streamed: {
    label: "Streamed",
    color: "hsl(var(--chart-1))",
  },
  received: {
    label: "Received",
    color: "hsl(var(--chart-2))",
  },
}

export function AnalyticsChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Flow Analytics</CardTitle>
        <CardDescription>Monthly streaming activity overview</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="streamed"
                stackId="1"
                stroke="var(--color-chart-1)"
                fill="var(--color-chart-1)"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="received"
                stackId="1"
                stroke="var(--color-chart-2)"
                fill="var(--color-chart-2)"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
