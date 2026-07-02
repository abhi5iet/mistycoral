"use client";

import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

type DashboardShellProps = {
  businessName: string;
  businessModel: "PRODUCT" | "SERVICE";
  children: React.ReactNode;
};

export function DashboardShell({
  businessName,
  businessModel,
  children,
}: DashboardShellProps) {
  return (
    <SidebarProvider>
      <AppSidebar businessName={businessName} businessModel={businessModel} />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <span className="text-sm font-medium text-muted-foreground">
            Seller back-office
          </span>
        </header>
        <div className="flex flex-1 flex-col p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
