"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { nextjsFeatures, reactFeatures } from "@/utils/constants";

function SidebarContentInternal() {
  const pathname = usePathname();

  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>
          <span className="text-lg font-bold">Next.js 16 & React 19.2</span>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === "/"}>
                <Link href="/">
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>
          <div className="flex items-center gap-2">
            <span>Next.js 16</span>
            <Badge variant="default" className="text-xs">
              {nextjsFeatures.length}
            </Badge>
          </div>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {nextjsFeatures.map((feature) => (
              <SidebarMenuItem key={feature.id}>
                <SidebarMenuButton asChild isActive={pathname === feature.path}>
                  <Link href={feature.path}>
                    <span>{feature.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>
          <div className="flex items-center gap-2">
            <span>React 19.2</span>
            <Badge variant="secondary" className="text-xs">
              {reactFeatures.length}
            </Badge>
          </div>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {reactFeatures.map((feature) => (
              <SidebarMenuItem key={feature.id}>
                <SidebarMenuButton asChild isActive={pathname === feature.path}>
                  <Link href={feature.path}>
                    <span>{feature.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}

function SidebarFallback() {
  return (
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>
          <span className="text-lg font-bold">Next.js 16 & React 19.2</span>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <Link href="/">
                  <span>Home</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>
          <div className="flex items-center gap-2">
            <span>Next.js 16</span>
            <Badge variant="default" className="text-xs">
              {nextjsFeatures.length}
            </Badge>
          </div>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {nextjsFeatures.map((feature) => (
              <SidebarMenuItem key={feature.id}>
                <SidebarMenuButton asChild>
                  <Link href={feature.path}>
                    <span>{feature.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>
          <div className="flex items-center gap-2">
            <span>React 19.2</span>
            <Badge variant="secondary" className="text-xs">
              {reactFeatures.length}
            </Badge>
          </div>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {reactFeatures.map((feature) => (
              <SidebarMenuItem key={feature.id}>
                <SidebarMenuButton asChild>
                  <Link href={feature.path}>
                    <span>{feature.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  );
}

export function AppSidebar() {
  return (
    <Sidebar>
      <Suspense fallback={<SidebarFallback />}>
        <SidebarContentInternal />
      </Suspense>
    </Sidebar>
  );
}
