"use client";

import React from "react";
import { 
  BarChart3, 
  Users, 
  Target, 
  TrendingUp, 
  Settings, 
  HelpCircle,
  Home,
  Calendar,
  FileText,
  Zap,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const navigation = [
  { name: "Dashboard", icon: Home, href: "/", active: true },
  { name: "Analytics", icon: BarChart3, href: "/analytics" },
  { name: "Campaigns", icon: Target, href: "/campaigns" },
  { name: "Audience", icon: Users, href: "/audience" },
  { name: "Reports", icon: FileText, href: "/reports" },
  { name: "Calendar", icon: Calendar, href: "/calendar" },
  { name: "Automation", icon: Zap, href: "/automation" },
];

const secondaryNavigation = [
  { name: "Settings", icon: Settings, href: "/settings" },
  { name: "Help & Support", icon: HelpCircle, href: "/help" },
];

export function Sidebar({ isCollapsed, onToggle, isMobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-gray-200 bg-white transition-all duration-300 dark:border-gray-800 dark:bg-gray-900",
          isCollapsed ? "w-16" : "w-64",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Sidebar header */}
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-secondary-600">
                <span className="text-sm font-bold text-white">A</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">
                AdMyBrand
              </span>
            </div>
          )}
          
          {/* Collapse toggle (desktop only) */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="hidden lg:flex"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex flex-1 flex-col gap-1 p-4">
          {/* Primary navigation */}
          <nav className="space-y-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  item.active
                    ? "bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200",
                  isCollapsed && "justify-center px-2"
                )}
                title={isCollapsed ? item.name : undefined}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {!isCollapsed && <span>{item.name}</span>}
                {item.active && !isCollapsed && (
                  <div className="ml-auto h-2 w-2 rounded-full bg-primary-500" />
                )}
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="my-4 border-t border-gray-200 dark:border-gray-700" />

          {/* Secondary navigation */}
          <nav className="space-y-1">
            {secondaryNavigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200",
                  isCollapsed && "justify-center px-2"
                )}
                title={isCollapsed ? item.name : undefined}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {!isCollapsed && <span>{item.name}</span>}
              </a>
            ))}
          </nav>

          {/* Upgrade card (when not collapsed) */}
          {!isCollapsed && (
            <div className="mt-auto">
              <div className="rounded-lg bg-gradient-to-br from-primary-500 to-secondary-600 p-4 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5" />
                  <span className="font-medium">Upgrade to Pro</span>
                </div>
                <p className="text-xs text-primary-100 mb-3">
                  Get advanced analytics and unlimited campaigns
                </p>
                <Button 
                  size="sm" 
                  className="w-full bg-white text-primary-600 hover:bg-primary-50"
                >
                  Upgrade Now
                </Button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}