'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Bell, Key, Shield, CreditCard } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-sm md:text-base text-gray-400">Manage your workspace settings</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <User className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Profile</h3>
              <p className="text-sm text-gray-400">Manage your profile information</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">Edit Profile</Button>
        </Card>
        
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-500/10 rounded-lg">
              <Bell className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Notifications</h3>
              <p className="text-sm text-gray-400">Configure notification preferences</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">Manage Notifications</Button>
        </Card>
        
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <Shield className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Security</h3>
              <p className="text-sm text-gray-400">Password and authentication</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">Security Settings</Button>
        </Card>
        
        <Card className="p-4 md:p-6 bg-gray-900/50 border-gray-800">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-yellow-500/10 rounded-lg">
              <CreditCard className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Billing</h3>
              <p className="text-sm text-gray-400">Subscription and payments</p>
            </div>
          </div>
          <Button variant="outline" className="w-full">Manage Billing</Button>
        </Card>
      </div>
    </div>
  );
}
