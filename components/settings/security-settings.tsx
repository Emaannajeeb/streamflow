"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Eye, EyeOff, Copy, Trash2, Plus, Shield, Key, Clock } from "lucide-react"
import { toast } from "sonner"

export function SecuritySettings() {
  const [showApiKey, setShowApiKey] = useState(false)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [sessionTimeout, setSessionTimeout] = useState("30")
  const [apiKeys] = useState([
    { id: "1", name: "Trading Bot", key: "sk_live_123...abc", created: "2024-01-15", lastUsed: "2024-01-20" },
    { id: "2", name: "Analytics Tool", key: "sk_live_456...def", created: "2024-01-10", lastUsed: "2024-01-19" },
  ])

  const copyApiKey = (key: string) => {
    navigator.clipboard.writeText(key)
    toast.success("API key copied to clipboard")
  }

  const revokeApiKey = (id: string) => {
    toast.success("API key revoked successfully")
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Two-Factor Authentication */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Shield className="h-4 w-4 sm:h-5 sm:w-5" />
            Two-Factor Authentication
          </CardTitle>
          <CardDescription className="text-sm">Add an extra layer of security to your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <Label htmlFor="2fa" className="text-sm font-medium">
                Enable 2FA
              </Label>
              <p className="text-xs sm:text-sm text-muted-foreground">Require authentication code from your phone</p>
            </div>
            <Switch id="2fa" checked={twoFactorEnabled} onCheckedChange={setTwoFactorEnabled} />
          </div>
          {!twoFactorEnabled && (
            <Button variant="outline" className="w-full bg-transparent">
              <Shield className="h-4 w-4 mr-2" />
              Setup Two-Factor Authentication
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Session Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
            Session Management
          </CardTitle>
          <CardDescription className="text-sm">Control how long you stay logged in</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="session-timeout" className="text-sm font-medium">
              Session Timeout
            </Label>
            <Select value={sessionTimeout} onValueChange={setSessionTimeout}>
              <SelectTrigger className="text-base">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="240">4 hours</SelectItem>
                <SelectItem value="480">8 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" className="w-full bg-transparent">
            End All Other Sessions
          </Button>
        </CardContent>
      </Card>

      {/* API Key Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <Key className="h-4 w-4 sm:h-5 sm:w-5" />
            API Keys
          </CardTitle>
          <CardDescription className="text-sm">Manage API keys for third-party integrations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Generate New API Key
          </Button>

          <div className="space-y-3">
            {apiKeys.map((apiKey) => (
              <div
                key={apiKey.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg gap-3"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-sm sm:text-base">{apiKey.name}</span>
                    <Badge variant="secondary">Active</Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                    <span className="font-mono break-all">{showApiKey ? apiKey.key : "sk_live_••••••••••••••••"}</span>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => setShowApiKey(!showApiKey)}>
                        {showApiKey ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => copyApiKey(apiKey.key)}>
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Created: {apiKey.created} • Last used: {apiKey.lastUsed}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => revokeApiKey(apiKey.id)}
                  className="text-destructive hover:text-destructive w-full sm:w-auto"
                >
                  <Trash2 className="h-4 w-4 mr-2 sm:mr-0" />
                  <span className="sm:hidden">Revoke</span>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
