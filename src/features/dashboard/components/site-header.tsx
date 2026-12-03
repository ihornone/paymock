'use client';

import * as React from 'react';
import Link from 'next/link';
import { Separator } from '@/shared/components/ui/separator';
import { SidebarTrigger } from '@/shared/components/ui/sidebar';
import { usePreferences } from '@/shared/config/preferences';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/components/ui/breadcrumb';

interface SiteHeaderProps {
  pageTitle?: string;
  projectName?: string | null;
  breadcrumb?: React.ReactNode;
}

export function SiteHeader({ pageTitle, projectName, breadcrumb }: SiteHeaderProps) {
  const { t } = usePreferences();

  return (
    <header className="group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 flex h-14 shrink-0 items-center justify-between border-b border-border/60 bg-background/95 px-4 backdrop-blur transition-[width,height] ease-linear lg:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
        <Separator
          orientation="vertical"
          className="mx-1 h-4 bg-border/80"
        />
        {breadcrumb ? (
          breadcrumb
        ) : (
          <Breadcrumb>
            <BreadcrumbList className="text-xs">
              <BreadcrumbItem className="hidden sm:inline-flex">
                <BreadcrumbLink asChild>
                  <Link href="/" className="text-muted-foreground hover:text-foreground">
                    {t.dashboard}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              {projectName && (
                <>
                  <BreadcrumbSeparator className="hidden sm:inline-flex text-muted-foreground/40" />
                  <BreadcrumbItem>
                    <span className="max-w-[140px] sm:max-w-[180px] truncate font-medium text-foreground">
                      {projectName}
                    </span>
                  </BreadcrumbItem>
                </>
              )}

              {pageTitle && (
                <>
                  <BreadcrumbSeparator className="text-muted-foreground/40" />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="font-semibold text-primary truncate">
                      {pageTitle}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              )}
            </BreadcrumbList>
          </Breadcrumb>
        )}
      </div>
    </header>
  );
}
