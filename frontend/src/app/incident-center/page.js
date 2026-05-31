'use client';

import { Card } from '@/components/ui/card';
import { StatusIndicator } from '@/components/shared/StatusIndicator';
import { mockIncidents } from '@/lib/mock-data';
import { formatTimestamp } from '@/lib/utils';
import { AlertCircle, Clock, User } from 'lucide-react';

export default function IncidentCenterPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Incident Center</h1>
        <p className="text-sm md:text-base text-gray-400">Monitor and manage production incidents</p>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Open</div>
          <div className="text-2xl md:text-3xl font-bold text-red-400">
            {mockIncidents.filter(i => i.status === 'open').length}
          </div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Investigating</div>
          <div className="text-2xl md:text-3xl font-bold text-orange-400">
            {mockIncidents.filter(i => i.status === 'investigating').length}
          </div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">Resolved</div>
          <div className="text-2xl md:text-3xl font-bold text-green-400">0</div>
        </Card>
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="text-sm text-gray-400 mb-1">MTTR</div>
          <div className="text-2xl md:text-3xl font-bold text-white">24m</div>
        </Card>
      </div>
      
      <div className="space-y-4">
        {mockIncidents.map(incident => (
          <Card key={incident.id} className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${incident.severity === 'critical' ? 'bg-red-500/10' : incident.severity === 'high' ? 'bg-orange-500/10' : 'bg-yellow-500/10'}`}>
                <AlertCircle className={`w-6 h-6 ${incident.severity === 'critical' ? 'text-red-400' : incident.severity === 'high' ? 'text-orange-400' : 'text-yellow-400'}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-white">{incident.title}</h3>
                  <StatusIndicator status={incident.status} label={incident.status} />
                  <span className={`text-xs px-2 py-1 rounded uppercase ${incident.severity === 'critical' ? 'bg-red-500/10 text-red-400' : incident.severity === 'high' ? 'bg-orange-500/10 text-orange-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                    {incident.severity}
                  </span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{incident.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Created {formatTimestamp(incident.createdAt)}</span>
                  </div>
                  {incident.assignedTo && (
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>Assigned to {incident.assignedTo}</span>
                    </div>
                  )}
                  <span>• {incident.affectedWorkflows.length} workflows affected</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
