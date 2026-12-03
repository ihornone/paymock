'use client';

import * as React from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { SidebarPreferences } from '@/shared/components/sidebar-preferences';
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/shared/components/ui/sidebar';
import { cn } from '@/shared/utils/cn';

export interface SecondaryItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  external?: boolean;
  isActive?: boolean;
}

export function NavSecondary({
  items,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SidebarGroup> & {
  items: SecondaryItem[];
}) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <SidebarGroup className={cn("mt-auto", className)} {...props}>
      <SidebarPreferences />
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                asChild
                isActive={item.isActive}
                tooltip={item.title}
              >
                {item.external ? (
                  <a href={item.url} target="_blank" rel="noreferrer">
                    <item.icon className="size-4 shrink-0" />
                    <span>{item.title}</span>
                    <ExternalLink className="ml-auto size-3 opacity-60" />
                  </a>
                ) : (
                  <Link href={item.url}>
                    <item.icon className="size-4 shrink-0" />
                    <span>{item.title}</span>
                  </Link>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
