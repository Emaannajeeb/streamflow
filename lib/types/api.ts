// Shared TypeScript interfaces for API responses

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface User {
  id: string
  walletAddress: string
  email?: string
  displayName?: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface Stream {
  id: string
  creatorId: string
  recipientAddress: string
  tokenMint: string
  amountPerPayment: number
  frequency: "daily" | "weekly" | "monthly"
  startDate: string
  endDate: string
  totalAmount: number
  totalPaid: number
  status: "active" | "paused" | "completed" | "cancelled"
  blockchainStreamId: string
  transactionSignature?: string
  createdAt: string
  updatedAt: string
}

export interface Payment {
  id: string
  streamId: string
  amount: number
  tokenMint: string
  status: "pending" | "completed" | "failed"
  transactionSignature?: string
  scheduledDate: string
  executedDate?: string
  createdAt: string
}

export interface Recipient {
  id: string
  userId: string
  name: string
  walletAddress: string
  notes?: string
  createdAt: string
  updatedAt: string
}
