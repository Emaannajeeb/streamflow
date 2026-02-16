"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, Plus, Edit, Trash2, Copy, ExternalLink, Users, Clock, DollarSign } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface Recipient {
  id: string
  name: string
  walletAddress: string
  notes: string
  totalStreamed: number
  activeStreams: number
  lastPayment: string
  tags: string[]
  createdAt: string
}

const mockRecipients: Recipient[] = [
  {
    id: "1",
    name: "Alice Johnson",
    walletAddress: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    notes: "Marketing consultant - monthly retainer",
    totalStreamed: 15420.5,
    activeStreams: 2,
    lastPayment: "2024-01-15",
    tags: ["Marketing", "Consultant"],
    createdAt: "2023-12-01",
  },
  {
    id: "2",
    name: "Bob Smith",
    walletAddress: "4vJ9JU1bJJE96FWSJKvHsmmFADCg4gpZQff4P3bkLKi",
    notes: "Developer - project-based payments",
    totalStreamed: 8750.0,
    activeStreams: 1,
    lastPayment: "2024-01-14",
    tags: ["Developer", "Freelancer"],
    createdAt: "2024-01-01",
  },
  {
    id: "3",
    name: "Carol Davis",
    walletAddress: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
    notes: "Content creator - weekly payments",
    totalStreamed: 3200.75,
    activeStreams: 1,
    lastPayment: "2024-01-13",
    tags: ["Content", "Creator"],
    createdAt: "2024-01-05",
  },
]

export default function RecipientsPage() {
  const [recipients, setRecipients] = useState<Recipient[]>(mockRecipients)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newRecipient, setNewRecipient] = useState({
    name: "",
    walletAddress: "",
    notes: "",
    tags: "",
  })

  const filteredRecipients = recipients.filter(
    (recipient) =>
      recipient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipient.walletAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipient.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const handleAddRecipient = () => {
    const recipient: Recipient = {
      id: Date.now().toString(),
      name: newRecipient.name,
      walletAddress: newRecipient.walletAddress,
      notes: newRecipient.notes,
      tags: newRecipient.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      totalStreamed: 0,
      activeStreams: 0,
      lastPayment: "",
      createdAt: new Date().toISOString().split("T")[0],
    }

    setRecipients([...recipients, recipient])
    setNewRecipient({ name: "", walletAddress: "", notes: "", tags: "" })
    setIsAddDialogOpen(false)
    toast({
      title: "Recipient Added",
      description: `${recipient.name} has been added to your address book.`,
    })
  }

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
    toast({
      title: "Address Copied",
      description: "Wallet address copied to clipboard.",
    })
  }

  const deleteRecipient = (id: string) => {
    setRecipients(recipients.filter((r) => r.id !== id))
    toast({
      title: "Recipient Removed",
      description: "Recipient has been removed from your address book.",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Address Book</h1>
          <p className="text-muted-foreground">Manage your payment recipients and contacts</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Recipient
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Recipient</DialogTitle>
              <DialogDescription>Add a new recipient to your address book for easy stream creation.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newRecipient.name}
                  onChange={(e) => setNewRecipient({ ...newRecipient, name: e.target.value })}
                  placeholder="Enter recipient name"
                />
              </div>
              <div>
                <Label htmlFor="address">Wallet Address</Label>
                <Input
                  id="address"
                  value={newRecipient.walletAddress}
                  onChange={(e) => setNewRecipient({ ...newRecipient, walletAddress: e.target.value })}
                  placeholder="Enter Solana wallet address"
                />
              </div>
              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={newRecipient.tags}
                  onChange={(e) => setNewRecipient({ ...newRecipient, tags: e.target.value })}
                  placeholder="e.g., Developer, Freelancer, Marketing"
                />
              </div>
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={newRecipient.notes}
                  onChange={(e) => setNewRecipient({ ...newRecipient, notes: e.target.value })}
                  placeholder="Add any notes about this recipient"
                  rows={3}
                />
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddRecipient}>Add Recipient</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Recipients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recipients.length}</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Recipients</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{recipients.filter((r) => r.activeStreams > 0).length}</div>
            <p className="text-xs text-muted-foreground">Currently receiving payments</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Streamed</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${recipients.reduce((sum, r) => sum + r.totalStreamed, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Across all recipients</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search recipients by name, address, or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Recipients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipients.map((recipient) => (
          <Card key={recipient.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarFallback className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
                      {recipient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-lg">{recipient.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <span className="font-mono text-xs">
                        {recipient.walletAddress.slice(0, 8)}...{recipient.walletAddress.slice(-8)}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0"
                        onClick={() => copyAddress(recipient.walletAddress)}
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                    onClick={() => deleteRecipient(recipient.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recipient.notes && <p className="text-sm text-muted-foreground">{recipient.notes}</p>}

              <div className="flex flex-wrap gap-1">
                {recipient.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Total Streamed</p>
                  <p className="font-semibold">${recipient.totalStreamed.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Active Streams</p>
                  <p className="font-semibold">{recipient.activeStreams}</p>
                </div>
              </div>

              {recipient.lastPayment && (
                <div className="text-sm">
                  <p className="text-muted-foreground">Last Payment</p>
                  <p className="font-semibold">{new Date(recipient.lastPayment).toLocaleDateString()}</p>
                </div>
              )}

              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  Create Stream
                </Button>
                <Button variant="outline" size="sm">
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRecipients.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No recipients found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm ? "Try adjusting your search terms." : "Add your first recipient to get started."}
            </p>
            {!searchTerm && (
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Add Recipient
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
