'use client';

import { Bell, User, Calendar, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { format } from 'date-fns';
import { ThemeToggle } from './theme-toggle';
import Link from 'next/link';

export function Header({ sidebarMinimized = false }: { sidebarMinimized?: boolean }) {
  const { user } = useAuth();

  return (
    <header className={`bg-card border-b border-border h-16 fixed right-0 top-0 flex items-center justify-between px-8 z-40 transition-all duration-300 ${
      sidebarMinimized ? 'left-16' : 'left-64'
    }`}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Calendar className="w-4 h-4" />
          <span>{format(new Date(), 'EEEE, MMMM d, yyyy')}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <button className="relative p-2 hover:bg-accent rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-6 border-l border-border">
          <div className="text-right">
            <p className="font-medium text-sm text-foreground">{user?.name || 'User'}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role || 'guest'}</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <Link href="/logout" className="ml-2 p-2 hover:bg-accent rounded-lg transition-colors">
            <LogOut className="w-4 h-4 text-muted-foreground" />
          </Link>
        </div>
      </div>
    </header>
  );
}
