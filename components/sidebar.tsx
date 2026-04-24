'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Truck,
  Users,
  DollarSign,
  Warehouse,
  Settings,
  LogOut,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Leaf,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { roleBasedNavigation } from '@/lib/navigation';

export function Sidebar({ onMinimizeChange }: { onMinimizeChange?: (minimized: boolean) => void } = {}) {
  const pathname = usePathname();
  const { user } = useAuth();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(['Dashboard'])
  );
  const [isMinimized, setIsMinimized] = useState(false);

  // Get role-based navigation
  const navigationItems = user ? roleBasedNavigation[user.role] : [];

  const toggleExpand = (label: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(label)) {
      newExpanded.delete(label);
    } else {
      newExpanded.add(label);
    }
    setExpandedItems(newExpanded);
  };

  const toggleMinimize = () => {
    const newMinimized = !isMinimized;
    setIsMinimized(newMinimized);
    onMinimizeChange?.(newMinimized);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <aside className={cn(
      "fixed left-0 top-0 h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col z-40 transition-all duration-300",
      isMinimized ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!isMinimized && (
          <button
            onClick={toggleMinimize}
            className="flex items-center gap-3 hover:opacity-80 transition-all duration-300 transform hover:scale-105 cursor-pointer"
          >
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <Leaf className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Avocado ERP</h1>
              <p className="text-xs text-muted-foreground">Enterprise System</p>
            </div>
          </button>
        )}
        {isMinimized && (
          <button
            onClick={toggleMinimize}
            className="flex justify-center w-full hover:opacity-80 transition-all duration-300 transform hover:scale-110 cursor-pointer"
          >
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 rotate-45 hover:rotate-90">
              <Leaf className="w-6 h-6 text-white transition-transform duration-500" />
            </div>
          </button>
        )}
        {!isMinimized && (
          <Button
            onClick={toggleMinimize}
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0 ml-2"
          >
            <ChevronLeft className="h-4 w-4 transition-transform duration-300" />
          </Button>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const expanded = expandedItems.has(item.label);
          const isItemActive = isActive(item.href);

          return (
            <div key={item.label}>
              <Button
                onClick={() => item.submenu && toggleExpand(item.label)}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors justify-start',
                  isItemActive && !item.submenu
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                )}
                variant="ghost"
                asChild={!item.submenu}
              >
                {!item.submenu ? (
                  <Link href={item.href}>
                    <Icon className="w-5 h-5 shrink-0" />
                    {!isMinimized && (
                      <span className="flex-1 text-left font-medium truncate">{item.label}</span>
                    )}
                  </Link>
                ) : (
                  <>
                    <Icon className="w-5 h-5 shrink-0" />
                    {!isMinimized && (
                      <>
                        <span className="flex-1 text-left font-medium truncate">{item.label}</span>
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 transition-transform shrink-0',
                            expanded && 'rotate-180'
                          )}
                        />
                      </>
                    )}
                  </>
                )}
              </Button>

              {/* Submenu */}
              {item.submenu && expanded && !isMinimized && (
                <div className="mt-2 ml-4 space-y-1 border-l-2 border-sidebar-accent pl-4">
                  {item.submenu.map((subitem) => (
                    <Link
                      key={subitem.label}
                      href={subitem.href}
                      className={cn(
                        'block px-3 py-2 rounded-lg text-sm transition-colors truncate',
                        isActive(subitem.href)
                          ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                          : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
                      )}
                    >
                      {subitem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-sidebar-border space-y-2">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors",
            isMinimized ? "justify-center px-2" : ""
          )}
        >
          <Settings className="w-5 h-5 shrink-0" />
          {!isMinimized && <span className="font-medium truncate">Settings</span>}
        </Link>
        <Link
          href="/logout"
          className={cn(
            "flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors",
            isMinimized ? "justify-center px-2" : ""
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!isMinimized && <span className="font-medium truncate">Logout</span>}
        </Link>
      </div>
    </aside>
  );
}
