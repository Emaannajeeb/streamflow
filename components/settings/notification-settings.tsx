"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Mail, Smartphone, MessageSquare } from "lucide-react"
import { useState } from "react"

interface NotificationSettings {
  email: {
    enabled: boolean
    address: string
    streamCreated: boolean
    paymentSent: boolean
    paymentReceived: boolean
    streamCompleted: boolean
    lowBalance: boolean
    securityAlerts: boolean
  }
  push: {
    enabled: boolean
    streamCreated: boolean
    paymentSent: boolean
    paymentReceived: boolean
    streamCompleted: boolean
    lowBalance: boolean
    securityAlerts: boolean
  }
  sms: {
    enabled: boolean
    phoneNumber: string
    securityAlerts: boolean
    criticalAlerts: boolean
  }
  frequency: string
}

export function NotificationSettings() {
  const [settings, setSettings] = useState<NotificationSettings>({
    email: {
      enabled: true,
      address: "john.doe@example.com",
      streamCreated: true,
      paymentSent: true,
      paymentReceived: true,
      streamCompleted: true,
      lowBalance: true,
      securityAlerts: true,
    },
    push: {
      enabled: true,
      streamCreated: false,
      paymentSent: true,
      paymentReceived: true,
      streamCompleted: true,
      lowBalance: true,
      securityAlerts: true,
    },
    sms: {
      enabled: false,
      phoneNumber: "",
      securityAlerts: false,
      criticalAlerts: false,
    },
    frequency: "immediate",
  })

  const updateEmailSetting = (key: keyof typeof settings.email, value: boolean | string) => {
    setSettings((prev) => ({
      ...prev,
      email: { ...prev.email, [key]: value },
    }))
  }

  const updatePushSetting = (key: keyof typeof settings.push, value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      push: { ...prev.push, [key]: value },
    }))
  }

  const updateSmsSetting = (key: keyof typeof settings.sms, value: boolean | string) => {
    setSettings((prev) => ({
      ...prev,
      sms: { ...prev.sms, [key]: value },
    }))
  }

  const handleSave = () => {
    console.log("Saving notification settings:", settings)
  }

  return (
    <div className="space-y-6">
      {/* Email Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Email Notifications
          </CardTitle>
          <CardDescription>Configure email alerts and notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="email-enabled">Enable Email Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive notifications via email</p>
            </div>
            <Switch
              id="email-enabled"
              checked={settings.email.enabled}
              onCheckedChange={(checked) => updateEmailSetting("enabled", checked)}
            />
          </div>

          {settings.email.enabled && (
            <>
              <div className="space-y-2">
                <Label htmlFor="email-address">Email Address</Label>
                <Input
                  id="email-address"
                  type="email"
                  value={settings.email.address}
                  onChange={(e) => updateEmailSetting("address", e.target.value)}
                />
              </div>

              <div className="space-y-4">
                <h4 className="font-medium">Email Alert Types</h4>
                <div className="space-y-3">
                  {[
                    { key: "streamCreated", label: "Stream Created", description: "When a new stream is created" },
                    { key: "paymentSent", label: "Payment Sent", description: "When a payment is sent" },
                    {
                      key: "paymentReceived",
                      label: "Payment Received",
                      description: "When you receive a payment",
                    },
                    { key: "streamCompleted", label: "Stream Completed", description: "When a stream finishes" },
                    { key: "lowBalance", label: "Low Balance", description: "When wallet balance is low" },
                    {
                      key: "securityAlerts",
                      label: "Security Alerts",
                      description: "Important security notifications",
                    },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div>
                        <Label>{item.label}</Label>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <Switch
                        checked={settings.email[item.key as keyof typeof settings.email] as boolean}
                        onCheckedChange={(checked) =>
                          updateEmailSetting(item.key as keyof typeof settings.email, checked)
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Push Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Push Notifications
          </CardTitle>
          <CardDescription>Configure browser and mobile push notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="push-enabled">Enable Push Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive real-time push notifications</p>
            </div>
            <Switch
              id="push-enabled"
              checked={settings.push.enabled}
              onCheckedChange={(checked) => updatePushSetting("enabled", checked)}
            />
          </div>

          {settings.push.enabled && (
            <div className="space-y-4">
              <h4 className="font-medium">Push Alert Types</h4>
              <div className="space-y-3">
                {[
                  { key: "streamCreated", label: "Stream Created", description: "When a new stream is created" },
                  { key: "paymentSent", label: "Payment Sent", description: "When a payment is sent" },
                  {
                    key: "paymentReceived",
                    label: "Payment Received",
                    description: "When you receive a payment",
                  },
                  { key: "streamCompleted", label: "Stream Completed", description: "When a stream finishes" },
                  { key: "lowBalance", label: "Low Balance", description: "When wallet balance is low" },
                  { key: "securityAlerts", label: "Security Alerts", description: "Important security notifications" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <div>
                      <Label>{item.label}</Label>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Switch
                      checked={settings.push[item.key as keyof typeof settings.push] as boolean}
                      onCheckedChange={(checked) => updatePushSetting(item.key as keyof typeof settings.push, checked)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* SMS Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5" />
            SMS Notifications
          </CardTitle>
          <CardDescription>Configure SMS alerts for critical events</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="sms-enabled">Enable SMS Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive SMS for critical alerts</p>
            </div>
            <Switch
              id="sms-enabled"
              checked={settings.sms.enabled}
              onCheckedChange={(checked) => updateSmsSetting("enabled", checked)}
            />
          </div>

          {settings.sms.enabled && (
            <>
              <div className="space-y-2">
                <Label htmlFor="phone-number">Phone Number</Label>
                <Input
                  id="phone-number"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={settings.sms.phoneNumber}
                  onChange={(e) => updateSmsSetting("phoneNumber", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Security Alerts</Label>
                    <p className="text-sm text-muted-foreground">Login attempts and security events</p>
                  </div>
                  <Switch
                    checked={settings.sms.securityAlerts}
                    onCheckedChange={(checked) => updateSmsSetting("securityAlerts", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Critical Alerts</Label>
                    <p className="text-sm text-muted-foreground">Failed transactions and system issues</p>
                  </div>
                  <Switch
                    checked={settings.sms.criticalAlerts}
                    onCheckedChange={(checked) => updateSmsSetting("criticalAlerts", checked)}
                  />
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Notification Frequency */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Notification Frequency
          </CardTitle>
          <CardDescription>Control how often you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="frequency">Notification Frequency</Label>
            <Select
              value={settings.frequency}
              onValueChange={(value) => setSettings({ ...settings, frequency: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate</SelectItem>
                <SelectItem value="hourly">Hourly Digest</SelectItem>
                <SelectItem value="daily">Daily Digest</SelectItem>
                <SelectItem value="weekly">Weekly Summary</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">
              Choose how frequently you want to receive non-critical notifications
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Bell className="h-4 w-4" />
          Save Notification Settings
        </Button>
      </div>
    </div>
  )
}
