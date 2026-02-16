"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { DatePickerWithRange } from "@/components/ui/date-range-picker"
import { Download, FileText, Calendar, Filter, Database } from "lucide-react"
import { toast } from "sonner"
import { addDays } from "date-fns"

export function ExportSettings() {
  const [dateRange, setDateRange] = useState({
    from: addDays(new Date(), -30),
    to: new Date(),
  })
  const [exportFormat, setExportFormat] = useState("csv")
  const [exportType, setExportType] = useState("transactions")
  const [includeFields, setIncludeFields] = useState({
    transactions: true,
    recipients: true,
    amounts: true,
    fees: true,
    timestamps: true,
    status: true,
  })

  const handleExport = () => {
    const selectedFields = Object.entries(includeFields)
      .filter(([_, selected]) => selected)
      .map(([field, _]) => field)

    toast.success(`Exporting ${exportType} as ${exportFormat.toUpperCase()}...`)
    // Simulate export process
    setTimeout(() => {
      toast.success("Export completed! Download will start shortly.")
    }, 2000)
  }

  const handleFieldChange = (field: string, checked: boolean) => {
    setIncludeFields((prev) => ({
      ...prev,
      [field]: checked,
    }))
  }

  return (
    <div className="space-y-6">
      {/* Export Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Configuration
          </CardTitle>
          <CardDescription>Configure your data export preferences</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Export Type */}
          <div className="space-y-2">
            <Label htmlFor="export-type">Export Type</Label>
            <Select value={exportType} onValueChange={setExportType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="transactions">Transaction History</SelectItem>
                <SelectItem value="streams">Stream Details</SelectItem>
                <SelectItem value="recipients">Recipient List</SelectItem>
                <SelectItem value="analytics">Analytics Report</SelectItem>
                <SelectItem value="tax">Tax Report</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Date Range */}
          <div className="space-y-2">
            <Label>Date Range</Label>
            <DatePickerWithRange date={dateRange} onDateChange={setDateRange} />
          </div>

          {/* Export Format */}
          <div className="space-y-2">
            <Label htmlFor="export-format">Export Format</Label>
            <Select value={exportFormat} onValueChange={setExportFormat}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV (Comma Separated)</SelectItem>
                <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
                <SelectItem value="pdf">PDF Report</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Field Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Include Fields
          </CardTitle>
          <CardDescription>Select which data fields to include in your export</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(includeFields).map(([field, checked]) => (
              <div key={field} className="flex items-center space-x-2">
                <Checkbox
                  id={field}
                  checked={checked}
                  onCheckedChange={(checked) => handleFieldChange(field, checked as boolean)}
                />
                <Label htmlFor={field} className="capitalize">
                  {field.replace(/([A-Z])/g, " $1").trim()}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Export Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Quick Export
          </CardTitle>
          <CardDescription>Pre-configured export templates for common use cases</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span className="font-medium">Tax Report 2024</span>
                </div>
                <span className="text-xs text-muted-foreground">All transactions for tax filing</span>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span className="font-medium">Monthly Summary</span>
                </div>
                <span className="text-xs text-muted-foreground">Last 30 days activity</span>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  <span className="font-medium">Complete Backup</span>
                </div>
                <span className="text-xs text-muted-foreground">All data and settings</span>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto p-4 bg-transparent">
              <div className="flex flex-col items-start gap-1">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  <span className="font-medium">Active Streams</span>
                </div>
                <span className="text-xs text-muted-foreground">Current active payments</span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Export Action */}
      <Card>
        <CardContent className="pt-6">
          <Button onClick={handleExport} className="w-full" size="lg">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
