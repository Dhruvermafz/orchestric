'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useOSStore } from '@/store/os-store';
import {
  LayoutDashboard,
  Workflow,
  Play,
  Cpu,
  Layers,
  FileText,
  Activity,
  Webhook,
  Key,
  Puzzle,
  AlertCircle,
  Inbox,
  Network,
  Code,
  Clock as ClockIcon,
  Settings,
} from 'lucide-react';
import { useRef, useEffect } from 'react';

const applications = [
  { id: 'dashboard', appId: 'dashboard', title: 'Dashboard', icon: LayoutDashboard },
  { id: 'workflows', appId: 'workflows', title: 'Workflows', icon: Workflow },
  { id: 'executions', appId: 'executions', title: 'Executions', icon: Play },
  { id: 'workers', appId: 'workers', title: 'Workers', icon: Cpu },
  { id: 'queues', appId: 'queues', title: 'Queues', icon: Layers },
  { id: 'logs', appId: 'logs', title: 'Logs', icon: FileText },
  { id: 'monitoring', appId: 'monitoring', title: 'Monitoring', icon: Activity },
  { id: 'webhooks', appId: 'webhooks', title: 'Webhooks', icon: Webhook },
  { id: 'api-keys', appId: 'api-keys', title: 'API Keys', icon: Key },
  { id: 'integrations', appId: 'integrations', title: 'Integrations', icon: Puzzle },
  { id: 'incidents', appId: 'incidents', title: 'Incident Center', icon: AlertCircle },
  { id: 'dead-letter', appId: 'dead-letter', title: 'Dead Letter Queue', icon: Inbox },
  { id: 'topology', appId: 'topology', title: 'Worker Topology', icon: Network },
  { id: 'playground', appId: 'playground', title: 'API Playground', icon: Code },
  { id: 'audit', appId: 'audit', title: 'Audit Timeline', icon: ClockIcon },
  { id: 'settings', appId: 'settings', title: 'Settings', icon: Settings },
];

export function StartMenu() {
  const { startMenuOpen, setStartMenuOpen, openWindow } = useOSStore();
  const menuRef = useRef(null);
  
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setStartMenuOpen(false);
      }
    }
    
    if (startMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [startMenuOpen, setStartMenuOpen]);
  
  const handleAppClick = (app) => {
    openWindow({
      id: app.id,
      appId: app.appId,
      title: app.title,
      icon: app.icon,
    });
    setStartMenuOpen(false);
  };
  
  return (
    <AnimatePresence>
      {startMenuOpen && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-14 left-2 w-96 max-h-[600px] bg-gray-900/95 backdrop-blur-xl border border-gray-800 rounded-xl shadow-2xl z-[1001] overflow-hidden"
        >
          <div className="p-4 border-b border-gray-800">
            <h2 className="text-lg font-bold text-white">Orchestrix</h2>
            <p className="text-xs text-gray-500">Distributed Workflow Automation</p>
          </div>
          
          <div className="p-2 max-h-[500px] overflow-y-auto">
            <div className="grid grid-cols-2 gap-2">
              {applications.map((app) => (
                <button
                  key={app.id}
                  onClick={() => handleAppClick(app)}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg hover:bg-gray-800 transition-colors group"
                >
                  <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-colors">
                    <app.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">
                    {app.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
