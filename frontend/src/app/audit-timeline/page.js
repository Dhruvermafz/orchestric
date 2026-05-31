'use client';

import { Card } from '@/components/ui/card';
import { mockAuditLogs } from '@/lib/mock-data';
import { formatTimestamp } from '@/lib/utils';
import { Clock, User, FileText } from 'lucide-react';

export default function AuditTimelinePage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Audit Timeline</h1>
        <p className="text-sm md:text-base text-gray-400">Track all system activities and changes</p>
      </div>
      
      <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
        <div className="space-y-6">
          {mockAuditLogs.map((log, i) => (
            <div key={log.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                {i < mockAuditLogs.length - 1 && <div className="w-0.5 flex-1 bg-gray-800 mt-2" />}
              </div>
              <div className="flex-1 pb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-medium text-white">{log.action}</span>
                  <span className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded">{log.resource}</span>
                </div>
                <p className="text-sm text-gray-400 mb-2">
                  {log.userName} performed action on {log.resourceId}
                </p>
                <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimestamp(log.timestamp)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{log.ipAddress}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
