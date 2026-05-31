'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/ui-store';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import {
  LayoutDashboard,
  Workflow,
  Play,
  Cpu,
  Layers,
  FileText,
  Activity,
  Settings,
  Plus,
  Search,
  RotateCcw,
} from 'lucide-react';

const commands = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/', keywords: ['home', 'overview'] },
  { icon: Workflow, label: 'Workflows', href: '/workflows', keywords: ['flow', 'automation'] },
  { icon: Play, label: 'Executions', href: '/executions', keywords: ['runs', 'jobs'] },
  { icon: Cpu, label: 'Workers', href: '/workers', keywords: ['servers', 'nodes'] },
  { icon: Layers, label: 'Queues', href: '/queues', keywords: ['queue', 'jobs'] },
  { icon: FileText, label: 'Logs', href: '/executions/logs', keywords: ['logging', 'output'] },
  { icon: Activity, label: 'Monitoring', href: '/monitoring', keywords: ['metrics', 'observability'] },
  { icon: Settings, label: 'Settings', href: '/settings', keywords: ['config', 'preferences'] },
];

const actions = [
  { icon: Plus, label: 'Create New Workflow', action: 'create-workflow' },
  { icon: RotateCcw, label: 'Restart Worker', action: 'restart-worker' },
  { icon: Search, label: 'Search Executions', action: 'search-executions' },
];

export function CommandPalette() {
  const router = useRouter();
  const { commandPaletteOpen, setCommandPaletteOpen } = useUIStore();
  
  useEffect(() => {
    const down = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    };
    
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [commandPaletteOpen, setCommandPaletteOpen]);
  
  const handleSelect = (callback) => {
    setCommandPaletteOpen(false);
    callback();
  };
  
  return (
    <CommandDialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        <CommandGroup heading="Navigation">
          {commands.map((command) => (
            <CommandItem
              key={command.href}
              onSelect={() => handleSelect(() => router.push(command.href))}
              className="flex items-center gap-3"
            >
              <command.icon className="w-4 h-4" />
              <span>{command.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        
        <CommandSeparator />
        
        <CommandGroup heading="Quick Actions">
          {actions.map((action) => (
            <CommandItem
              key={action.action}
              onSelect={() => handleSelect(() => console.log(action.action))}
              className="flex items-center gap-3"
            >
              <action.icon className="w-4 h-4" />
              <span>{action.label}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
