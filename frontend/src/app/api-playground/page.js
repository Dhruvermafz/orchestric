'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Code } from 'lucide-react';
import { useState } from 'react';

export default function ApiPlaygroundPage() {
  const [response, setResponse] = useState(null);
  
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">API Playground</h1>
        <p className="text-sm md:text-base text-gray-400">Test workflow API endpoints</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-4">Request</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Method</label>
              <select className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white">
                <option>POST</option>
                <option>GET</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Endpoint</label>
              <input type="text" placeholder="/api/workflows/execute" className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Payload</label>
              <textarea rows={10} placeholder='{\n  "workflowId": "wf_001",\n  "data": {}\n}' className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white font-mono text-sm" />
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700"><Play className="w-4 h-4 mr-2" />Send Request</Button>
          </div>
        </Card>
        
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <h3 className="text-lg font-semibold text-white mb-4">Response</h3>
          <div className="p-4 bg-gray-800 rounded border border-gray-700 h-[400px] overflow-auto">
            <pre className="text-sm text-gray-400 font-mono">
              {response || '// Response will appear here'}
            </pre>
          </div>
        </Card>
      </div>
    </div>
  );
}
