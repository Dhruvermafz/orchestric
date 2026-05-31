import { create } from 'zustand';
import { generateMockLogs } from '@/lib/mock-data';

export const useExecutionStore = create((set, get) => ({
  executions: [],
  currentExecution: null,
  isExecuting: false,
  executionLogs: [],
  
  startExecution: (workflowId, workflowName) => {
    const execution = {
      id: `exec_${Date.now()}`,
      workflowId,
      workflowName,
      status: 'running',
      startTime: new Date(),
      triggeredBy: 'Manual',
      triggerType: 'manual',
      nodeExecutions: [],
      logs: [],
      retryCount: 0,
    };
    
    set({ 
      currentExecution: execution, 
      isExecuting: true,
      executionLogs: [],
    });
  },
  
  updateNodeExecution: (nodeId, status) => {
    const { currentExecution } = get();
    if (!currentExecution) return;
    
    const nodeExecutions = [...currentExecution.nodeExecutions];
    const existingIndex = nodeExecutions.findIndex((ne) => ne.nodeId === nodeId);
    
    if (existingIndex >= 0) {
      nodeExecutions[existingIndex] = {
        ...nodeExecutions[existingIndex],
        ...status,
      };
    } else {
      nodeExecutions.push({
        nodeId,
        nodeName: nodeId,
        status: status.status || 'running',
        startTime: new Date(),
        retryCount: 0,
        ...status,
      });
    }
    
    set({
      currentExecution: {
        ...currentExecution,
        nodeExecutions,
      },
    });
  },
  
  completeExecution: (success, error) => {
    const { currentExecution, executions } = get();
    if (!currentExecution) return;
    
    const endTime = new Date();
    const duration = endTime.getTime() - currentExecution.startTime.getTime();
    
    const completedExecution = {
      ...currentExecution,
      status: success ? 'completed' : 'failed',
      endTime,
      duration,
      error,
    };
    
    set({
      currentExecution: null,
      isExecuting: false,
      executions: [completedExecution, ...executions],
    });
  },
  
  addLog: (log) => set((state) => ({
    executionLogs: [...state.executionLogs, log],
  })),
  
  clearLogs: () => set({ executionLogs: [] }),
  
  setCurrentExecution: (execution) => set({ currentExecution: execution }),
}));
