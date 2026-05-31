import { create } from 'zustand';
import { mockWorkflows } from '@/lib/mock-data';

export const useWorkflowStore = create((set) => ({
  workflows: mockWorkflows,
  selectedWorkflow: null,
  isBuilderOpen: false,
  
  setWorkflows: (workflows) => set({ workflows }),
  selectWorkflow: (workflow) => set({ selectedWorkflow: workflow }),
  addWorkflow: (workflow) => set((state) => ({ workflows: [...state.workflows, workflow] })),
  updateWorkflow: (id, updates) => set((state) => ({
    workflows: state.workflows.map((w) => w.id === id ? { ...w, ...updates } : w),
  })),
  deleteWorkflow: (id) => set((state) => ({
    workflows: state.workflows.filter((w) => w.id !== id),
  })),
  openBuilder: () => set({ isBuilderOpen: true }),
  closeBuilder: () => set({ isBuilderOpen: false }),
}));
