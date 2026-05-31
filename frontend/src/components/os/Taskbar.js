'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useOSStore } from '@/store/os-store';
import { Clock, Terminal, Grid3x3 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Taskbar() {
  const { windows, toggleStartMenu, startMenuOpen, restoreWindow, setActiveWindow } = useOSStore();
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-gray-900/95 backdrop-blur-sm border-t border-gray-800 z-[1000] flex items-center px-2 gap-2">
      {/* Start Button */}
      <button
        onClick={toggleStartMenu}
        className={cn(
          "p-2 rounded-lg transition-colors",
          startMenuOpen ? "bg-blue-500/20 text-blue-400" : "hover:bg-gray-800 text-gray-400"
        )}
      >
        <Grid3x3 className="w-5 h-5" />
      </button>
      
      {/* Separator */}
      <div className="w-px h-6 bg-gray-800" />
      
      {/* Open Windows */}
      <div className="flex-1 flex items-center gap-1 overflow-x-auto">
        {windows.map((window) => (
          <button
            key={window.id}
            onClick={() => {
              if (window.minimized) {
                restoreWindow(window.id);
              } else {
                setActiveWindow(window.id);
              }
            }}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors max-w-xs",
              window.minimized
                ? "bg-gray-800 text-gray-400"
                : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
            )}
          >
            {window.icon && <window.icon className="w-4 h-4 flex-shrink-0" />}
            <span className="text-sm truncate">{window.title}</span>
          </button>
        ))}
      </div>
      
      {/* System Tray */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-400">
          <Clock className="w-4 h-4" />
          <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        </div>
      </div>
    </div>
  );
}
