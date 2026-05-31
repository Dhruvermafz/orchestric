'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LogStream } from '@/components/shared/LogStream';
import { generateMockLogs } from '@/lib/mock-data';
import { Download, Filter, Search } from 'lucide-react';

export default function LogsPage() {
  const logs = generateMockLogs('exec_live', 100);
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Execution Logs</h1>
          <p className="text-sm md:text-base text-gray-400">Real-time log streaming</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Filter className="w-4 h-4 mr-2" />Filter</Button>
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-2" />Export</Button>
        </div>
      </div>
      
      <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
        <div className="h-[calc(100vh-300px)]">
          <LogStream logs={logs} autoScroll />
        </div>
      </Card>
    </div>
  );
}
