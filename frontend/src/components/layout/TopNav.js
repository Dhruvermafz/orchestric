'use client';

import { Search, Bell, Command, User, ChevronDown, Cpu, Activity, Menu, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';
import { useUIStore } from '@/store/ui-store';
import { useMonitoringStore } from '@/store/monitoring-store';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mockUser, mockWorkspace } from '@/lib/mock-data';
import { useOSStore } from '@/store/os-store';

export default function TopNav() {
  const { setCommandPaletteOpen, toggleSidebar } = useUIStore();
  const { workers } = useMonitoringStore();
  const { osMode, toggleOSMode } = useOSStore();
  
  const activeWorkers = workers.filter(w => w.status === 'healthy' || w.status === 'degraded').length;
  const activeJobs = workers.reduce((sum, w) => sum + w.activeJobs, 0);
  
  return (
    <div className="h-16 border-b border-gray-800 bg-gray-950/50 backdrop-blur-sm flex items-center justify-between px-4 md:px-6 sticky top-0 z-40">
      {/* Left: Mobile Menu + Search */}
      <div className="flex items-center gap-2 md:gap-4 flex-1">
        {/* Mobile Menu Button */}
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        {/* Search */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden sm:flex items-center gap-3 px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-700 transition-colors group max-w-md w-full"
        >
          <Search className="w-4 h-4 text-gray-500 group-hover:text-gray-400" />
          <span className="text-sm text-gray-500 group-hover:text-gray-400">Search...</span>
          <div className="ml-auto hidden lg:flex items-center gap-1 text-xs text-gray-600">
            <kbd className="px-1.5 py-0.5 bg-gray-800 border border-gray-700 rounded">⌘</kbd>
            <kbd className="px-1.5 py-0.5 bg-gray-800 border border-gray-700 rounded">K</kbd>
          </div>
        </button>
        
        {/* Mobile Search Icon */}
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="sm:hidden p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
      
      {/* Center: Live Stats (Hidden on small mobile) */}
      <div className="hidden md:flex items-center gap-4 lg:gap-6">
        <motion.div
          className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="relative">
            <Cpu className="w-4 h-4 text-green-400" />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          </div>
          <div className="text-sm">
            <span className="text-gray-400 hidden lg:inline">Workers:</span>
            <span className="ml-1.5 font-semibold text-green-400">{activeWorkers}</span>
          </div>
        </motion.div>
        
        <motion.div
          className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        >
          <Activity className="w-4 h-4 text-blue-400" />
          <div className="text-sm">
            <span className="text-gray-400 hidden lg:inline">Active:</span>
            <span className="ml-1.5 font-semibold text-blue-400">{activeJobs}</span>
          </div>
        </motion.div>
      </div>
      
      {/* Right: Actions & User */}
      <div className="flex items-center gap-2 md:gap-3 flex-1 justify-end">
        {/* OS Mode Toggle */}
        <button
          onClick={toggleOSMode}
          className={`p-2 rounded-lg transition-colors ${
            osMode 
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
              : 'hover:bg-gray-800 text-gray-400 hover:text-white'
          }`}
          title={osMode ? 'Exit OS Mode' : 'Enter OS Mode'}
        >
          <Monitor className="w-5 h-5" />
        </button>
        
        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        
        {/* Command Palette Trigger */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCommandPaletteOpen(true)}
          className="hidden lg:flex items-center gap-2 text-gray-400"
        >
          <Command className="w-4 h-4" />
        </Button>
        
        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 md:gap-3 px-2 md:px-3 py-2 rounded-lg hover:bg-gray-800 transition-colors">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-sm font-semibold text-white">
                  {mockUser.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div className="hidden md:block text-left">
                <div className="text-sm font-medium text-white">{mockUser.name}</div>
                <div className="text-xs text-gray-500">{mockWorkspace.name}</div>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500 hidden md:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span>{mockUser.name}</span>
                <span className="text-xs font-normal text-gray-500">{mockUser.email}</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Workspace Settings</DropdownMenuItem>
            <DropdownMenuItem>Billing</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-400">Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
