'use client';

import { Rnd } from 'react-rnd';
import { motion } from 'framer-motion';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';
import { useOSStore } from '@/store/os-store';
import { cn } from '@/lib/utils';
import { getAppComponent } from '@/lib/app-registry';
import { Suspense } from 'react';

function WindowLoader() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-2"></div>
        <p className="text-sm text-gray-400">Loading application...</p>
      </div>
    </div>
  );
}

export function OSWindow({ window }) {
  const { closeWindow, minimizeWindow, maximizeWindow, setActiveWindow, updateWindowPosition, updateWindowSize, activeWindowId } = useOSStore();
  
  const isActive = activeWindowId === window.id;
  
  if (window.minimized) return null;
  
  const handleDragStart = () => {
    setActiveWindow(window.id);
  };
  
  const position = window.maximized 
    ? { x: 0, y: 0 }
    : { x: window.x, y: window.y };
  
  const size = window.maximized
    ? { width: '100vw', height: 'calc(100vh - 48px)' }
    : { width: window.width, height: window.height };
  
  // Get the actual page component
  const AppComponent = getAppComponent(window.appId);
  
  return (
    <Rnd
      position={position}
      size={size}
      onDragStart={handleDragStart}
      onDragStop={(e, d) => {
        if (!window.maximized) {
          updateWindowPosition(window.id, d.x, d.y);
        }
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        if (!window.maximized) {
          updateWindowSize(window.id, ref.offsetWidth, ref.offsetHeight);
          updateWindowPosition(window.id, position.x, position.y);
        }
      }}
      minWidth={600}
      minHeight={400}
      bounds="parent"
      dragHandleClassName="window-drag-handle"
      disableDragging={window.maximized}
      enableResizing={!window.maximized}
      style={{ zIndex: window.zIndex }}
      className="absolute"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={cn(
          "h-full flex flex-col bg-gray-900 border rounded-lg overflow-hidden shadow-2xl",
          isActive ? "border-blue-500 shadow-blue-500/20" : "border-gray-700"
        )}
        onClick={() => setActiveWindow(window.id)}
      >
        {/* Window Title Bar */}
        <div className={cn(
          "window-drag-handle flex items-center justify-between px-4 py-2.5 border-b cursor-move select-none",
          isActive ? "bg-blue-500/10 border-blue-500/20" : "bg-gray-800 border-gray-700"
        )}>
          <div className="flex items-center gap-2">
            {window.icon && <window.icon className="w-4 h-4 text-gray-400" />}
            <span className="text-sm font-medium text-white">{window.title}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => minimizeWindow(window.id)}
              className="p-1.5 rounded hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
              title="Minimize"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              onClick={() => maximizeWindow(window.id)}
              className="p-1.5 rounded hover:bg-gray-700 text-gray-400 hover:text-white transition-colors"
              title={window.maximized ? "Restore" : "Maximize"}
            >
              {window.maximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={() => closeWindow(window.id)}
              className="p-1.5 rounded hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-colors"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Window Content - Render actual page component */}
        <div className="flex-1 overflow-auto bg-gray-950">
          <Suspense fallback={<WindowLoader />}>
            {AppComponent ? <AppComponent /> : (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500">Application not found</p>
              </div>
            )}
          </Suspense>
        </div>
      </motion.div>
    </Rnd>
  );
}
