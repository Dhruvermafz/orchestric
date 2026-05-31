'use client';

import { useOSStore } from '@/store/os-store';
import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import { CommandPalette } from '@/components/layout/CommandPalette';
import { OSLayout } from '@/components/os/OSLayout';

export function ClientLayout({ children }) {
  const { osMode } = useOSStore();
  
  if (osMode) {
    return <OSLayout>{children}</OSLayout>;
  }
  
  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-auto grid-background">
          {children}
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}
