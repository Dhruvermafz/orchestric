import { create } from 'zustand';
import { mockWorkers, mockQueues } from '@/lib/mock-data';

export const useMonitoringStore = create((set) => ({
  workers: mockWorkers,
  queues: mockQueues,
  
  setWorkers: (workers) => set({ workers }),
  updateWorker: (id, updates) => set((state) => ({
    workers: state.workers.map((w) => w.id === id ? { ...w, ...updates } : w),
  })),
  
  setQueues: (queues) => set({ queues }),
  updateQueue: (id, updates) => set((state) => ({
    queues: state.queues.map((q) => q.id === id ? { ...q, ...updates } : q),
  })),
}));
