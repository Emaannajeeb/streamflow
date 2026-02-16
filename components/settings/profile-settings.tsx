"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Camera, Save, User } from "lucide-react"
import { useState } from "react"

export function ProfileSettings() {
  const [profile, setProfile] = useState({
    displayName: "John Doe",
    email: "john.doe@example.com",
    bio: "Crypto enthusiast and DeFi investor",
    location: "San Francisco, CA",
    website: "https://johndoe.com",
    twitter: "@johndoe",
    avatar: "/diverse-user-avatars.png",
  })

  const [isEditing, setIsEditing] = useState(false)

  const handleSave = () => {
    // Save profile changes
    console.log("Saving profile:", profile)
    setIsEditing(false)
  }

  const handleAvatarUpload = () => {
    // Handle avatar upload
    console.log("Upload avatar")
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
            <User className="h-4 w-4 sm:h-5 sm:w-5" />
            Profile Information
          </CardTitle>
          <CardDescription className="text-sm">Update your personal information and profile details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 sm:space-y-6">
          {/* Avatar Section */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            <div className="relative">
              <Avatar className="h-20 w-20 sm:h-24 sm:w-24">
                <AvatarImage src={profile.avatar || "/placeholder.svg"} alt="Profile avatar" />
                <AvatarFallback className="text-base sm:text-lg">
                  {profile.displayName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <Button
                size="sm"
                variant="outline"
                className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 h-7 w-7 sm:h-8 sm:w-8 rounded-full p-0 bg-background"
                onClick={handleAvatarUpload}
              >
                <Camera className="h-3 w-3" />
              </Button>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <h3 className="text-lg font-semibold">{profile.displayName}</h3>
              <p className="text-sm text-muted-foreground break-all sm:break-normal">{profile.email}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                <Badge variant="secondary">Pro Member</Badge>
                <Badge variant="outline">Verified</Badge>
              </div>
            </div>
          </div>

          {/* Profile Form */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="displayName" className="text-sm font-medium">
                Display Name
              </Label>
              <Input
                id="displayName"
                value={profile.displayName}
                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                disabled={!isEditing}
                className="text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                disabled={!isEditing}
                className="text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location" className="text-sm font-medium">
                Location
              </Label>
              <Input
                id="location"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                disabled={!isEditing}
                placeholder="City, Country"
                className="text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website" className="text-sm font-medium">
                Website
              </Label>
              <Input
                id="website"
                value={profile.website}
                onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                disabled={!isEditing}
                placeholder="https://yourwebsite.com"
                className="text-base"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="twitter" className="text-sm font-medium">
                Twitter Handle
              </Label>
              <Input
                id="twitter"
                value={profile.twitter}
                onChange={(e) => setProfile({ ...profile, twitter: e.target.value })}
                disabled={!isEditing}
                placeholder="@username"
                className="text-base"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio" className="text-sm font-medium">
              Bio
            </Label>
            <Textarea
              id="bio"
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              disabled={!isEditing}
              placeholder="Tell us about yourself..."
              rows={3}
              className="text-base resize-none"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-2">
            {isEditing ? (
              <>
                <Button variant="outline" onClick={() => setIsEditing(false)} className="bg-transparent">
                  Cancel
                </Button>
                <Button onClick={handleSave} className="flex items-center justify-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsEditing(true)} className="w-full sm:w-auto">
                Edit Profile
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Account Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">Account Statistics</CardTitle>
          <CardDescription className="text-sm">Your activity summary</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-primary">12</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Active Streams</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-primary">$45,231</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Total Streamed</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-primary">28</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Recipients</p>
            </div>
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-primary">156</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Days Active</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
