'use client';

import { Sidebar } from './sidebar';
import { Header } from './header';
import { useState } from 'react';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const [sidebarMinimized, setSidebarMinimized] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar onMinimizeChange={setSidebarMinimized} />
      <Header sidebarMinimized={sidebarMinimized} />
      <main className={`fixed top-16 right-0 bottom-0 overflow-auto p-8 bg-background transition-all duration-300 ${
        sidebarMinimized ? 'left-16' : 'left-64'
      }`}>
        {children}
      </main>
    </div>
  );
}
