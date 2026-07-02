"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboardIcon,
  PackageIcon,
  ShoppingCartIcon,
  UsersIcon,
  RefreshCwIcon,
  WrenchIcon,
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

type AppSidebarProps = {
  businessName: string;
  businessModel: "PRODUCT" | "SERVICE";
};

export function AppSidebar({ businessName, businessModel }: AppSidebarProps) {
  const pathname = usePathname();
  const isProduct = businessModel === "PRODUCT";

  const navItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboardIcon,
      disabled: false,
    },
    {
      title: "Customers",
      href: "/dashboard/customers",
      icon: UsersIcon,
      disabled: false,
    },
    {
      title: isProduct ? "Products" : "Services",
      href: isProduct ? "/dashboard/products" : "/dashboard/services",
      icon: isProduct ? PackageIcon : WrenchIcon,
      disabled: true,
    },
    {
      title: isProduct ? "Orders" : "Subscriptions",
      href: isProduct ? "/dashboard/orders" : "/dashboard/subscriptions",
      icon: isProduct ? ShoppingCartIcon : RefreshCwIcon,
      disabled: true,
    },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex flex-col gap-1 px-2 py-1">
          <span className="truncate text-sm font-semibold">{businessName}</span>
          <Badge variant="secondary" className="w-fit text-xs">
            {isProduct ? "Product" : "Service"}
          </Badge>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Seller</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.disabled ? (
                    <SidebarMenuButton
                      disabled
                      tooltip={item.title}
                      className="opacity-60"
                    >
                      <item.icon />
                      <span>{item.title}</span>
                      <Badge variant="outline" className="ml-auto text-[10px]">
                        Soon
                      </Badge>
                    </SidebarMenuButton>
                  ) : (
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={item.title}
                      render={<Link href={item.href} />}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-1">
          <UserButton />
          <span className="text-xs text-muted-foreground">Account</span>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
