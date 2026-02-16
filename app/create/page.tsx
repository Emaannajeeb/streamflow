"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { StreamCreationWizard } from "@/components/stream-creation-wizard"

export default function CreateStreamPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <div className="flex flex-1 flex-col gap-6 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">Create New Stream</h1>
              <p className="text-muted-foreground">Set up automated crypto payments with our step-by-step wizard</p>
            </div>
          </div>
          <StreamCreationWizard />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
