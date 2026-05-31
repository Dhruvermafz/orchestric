'use client';

import { useOSStore } from '@/store/os-store';
import { OSWindow } from './OSWindow';
import { Taskbar } from './Taskbar';
import { StartMenu } from './StartMenu';
import { AnimatePresence } from 'framer-motion';

export function OSLayout({ children }) {
  const { windows } = useOSStore();
  
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-black">
      {/* Desktop Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(59, 130, 246, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59, 130, 246, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
      </div>
      
      {/* Desktop Area */}
      <div className="relative h-[calc(100vh-48px)] w-full overflow-hidden">
        <AnimatePresence>
          {windows.map((window) => (
            <OSWindow key={window.id} window={window} />
          ))}
        </AnimatePresence>
        
        {/* Empty Desktop Message */}
        {windows.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="text-6xl mb-4">🖥️</div>
              <h2 className="text-2xl font-bold text-white mb-2">Welcome to Orchestrix OS</h2>
              <p className="text-gray-400 mb-4">Click the grid icon in the taskbar to open applications</p>
              <div className="flex items-center gap-2 justify-center text-sm text-gray-500">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>All systems operational</span>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Taskbar */}
      <Taskbar />
      
      {/* Start Menu */}
      <StartMenu />
    </div>
  );
}
