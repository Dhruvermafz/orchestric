'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion, AnimatePresence } from 'framer-motion';
import CustomNode from '@/components/workflow/CustomNode';
import CustomEdge from '@/components/workflow/CustomEdge';
import { nodeTypes as availableNodeTypes } from '@/lib/node-types';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { LogStream } from '@/components/shared/LogStream';
import { useExecutionStore } from '@/store/execution-store';
import {
  Play,
  Save,
  Settings,
  Plus,
  X,
  ChevronRight,
  ChevronLeft,
  Loader2,
  AlertCircle,
  FileText,
} from 'lucide-react';
import { toast } from 'sonner';
import { v4 as uuidv4 } from 'uuid';

const nodeTypes = {
  custom: CustomNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

const initialNodes = [];
const initialEdges = [];

export default function WorkflowBuilder() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [showNodePalette, setShowNodePalette] = useState(true);
  const [showLogs, setShowLogs] = useState(true);
  const [selectedNodeType, setSelectedNodeType] = useState(null);
  
  const {
    isExecuting,
    executionLogs,
    startExecution,
    updateNodeExecution,
    completeExecution,
    addLog,
    clearLogs,
  } = useExecutionStore();
  
  const onConnect = useCallback(
    (params) =>
      setEdges((eds) => addEdge({ ...params, type: 'custom', animated: false }, eds)),
    [setEdges]
  );
  
  const addNodeToCanvas = useCallback((nodeTypeId) => {
    const nodeType = availableNodeTypes.find(nt => nt.id === nodeTypeId);
    if (!nodeType) return;
    
    const newNode = {
      id: `node_${uuidv4()}`,
      type: 'custom',
      position: {
        x: Math.random() * 500 + 100,
        y: Math.random() * 300 + 100,
      },
      data: {
        label: nodeType.label,
        nodeTypeId: nodeType.id,
        status: 'idle',
        retryCount: 0,
      },
    };
    
    setNodes((nds) => [...nds, newNode]);
    toast.success(`Added ${nodeType.label} node`);
  }, [setNodes]);
  
  const onDragStart = (event, nodeTypeId) => {
    event.dataTransfer.setData('application/reactflow', nodeTypeId);
    event.dataTransfer.effectAllowed = 'move';
  };
  
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const nodeTypeId = event.dataTransfer.getData('application/reactflow');
      const nodeType = availableNodeTypes.find(nt => nt.id === nodeTypeId);
      if (!nodeType) return;
      
      const reactFlowBounds = event.currentTarget.getBoundingClientRect();
      const position = {
        x: event.clientX - reactFlowBounds.left - 100,
        y: event.clientY - reactFlowBounds.top - 50,
      };
      
      const newNode = {
        id: `node_${uuidv4()}`,
        type: 'custom',
        position,
        data: {
          label: nodeType.label,
          nodeTypeId: nodeType.id,
          status: 'idle',
          retryCount: 0,
        },
      };
      
      setNodes((nds) => [...nds, newNode]);
      toast.success(`Added ${nodeType.label} node`);
    },
    [setNodes]
  );
  
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);
  
  const handleSave = () => {
    toast.success('Workflow saved successfully');
  };
  
  const simulateExecution = async () => {
    if (nodes.length === 0) {
      toast.error('Add nodes to workflow first');
      return;
    }
    
    clearLogs();
    startExecution('wf_builder', 'Test Workflow');
    
    // Initial log
    addLog({
      id: `log_${Date.now()}`,
      executionId: 'exec_test',
      timestamp: new Date(),
      level: 'info',
      message: 'Starting workflow execution...',
    });
    
    // Sort nodes by position (top to bottom)
    const sortedNodes = [...nodes].sort((a, b) => a.position.y - b.position.y);
    
    for (let i = 0; i < sortedNodes.length; i++) {
      const node = sortedNodes[i];
      
      // Update to running
      setNodes((nds) =>
        nds.map((n) =>
          n.id === node.id
            ? { ...n, data: { ...n.data, status: 'running' } }
            : n
        )
      );
      
      // Animate edge if not first node
      if (i > 0) {
        const prevNode = sortedNodes[i - 1];
        setEdges((eds) =>
          eds.map((e) =>
            e.source === prevNode.id && e.target === node.id
              ? { ...e, data: { active: true }, animated: true }
              : e
          )
        );
      }
      
      addLog({
        id: `log_${Date.now()}_${i}`,
        executionId: 'exec_test',
        timestamp: new Date(),
        level: 'info',
        message: `Executing node: ${node.data.label}`,
        metadata: { nodeId: node.id },
      });
      
      updateNodeExecution(node.id, { status: 'running' });
      
      // Simulate execution time
      const executionTime = Math.random() * 1000 + 500;
      await new Promise(resolve => setTimeout(resolve, executionTime));
      
      // Random success/failure (90% success rate)
      const success = Math.random() > 0.1;
      
      if (success) {
        setNodes((nds) =>
          nds.map((n) =>
            n.id === node.id
              ? {
                  ...n,
                  data: {
                    ...n.data,
                    status: 'success',
                    executionTime: Math.floor(executionTime),
                  },
                }
              : n
          )
        );
        
        addLog({
          id: `log_${Date.now()}_${i}_success`,
          executionId: 'exec_test',
          timestamp: new Date(),
          level: 'info',
          message: `Node ${node.data.label} completed successfully in ${Math.floor(executionTime)}ms`,
        });
        
        updateNodeExecution(node.id, {
          status: 'success',
          endTime: new Date(),
          duration: Math.floor(executionTime),
        });
      } else {
        // Failure
        setNodes((nds) =>
          nds.map((n) =>
            n.id === node.id
              ? {
                  ...n,
                  data: {
                    ...n.data,
                    status: 'failed',
                    error: 'Connection timeout',
                  },
                }
              : n
          )
        );
        
        addLog({
          id: `log_${Date.now()}_${i}_error`,
          executionId: 'exec_test',
          timestamp: new Date(),
          level: 'error',
          message: `Node ${node.data.label} failed: Connection timeout`,
        });
        
        completeExecution(false, 'Node execution failed');
        toast.error('Workflow execution failed');
        return;
      }
      
      // Deactivate edge
      if (i > 0) {
        const prevNode = sortedNodes[i - 1];
        setEdges((eds) =>
          eds.map((e) =>
            e.source === prevNode.id && e.target === node.id
              ? { ...e, data: { active: false }, animated: false }
              : e
          )
        );
      }
    }
    
    addLog({
      id: `log_${Date.now()}_complete`,
      executionId: 'exec_test',
      timestamp: new Date(),
      level: 'info',
      message: 'Workflow execution completed successfully',
    });
    
    completeExecution(true);
    toast.success('Workflow executed successfully');
  };
  
  const resetWorkflow = () => {
    setNodes((nds) =>
      nds.map((n) => ({
        ...n,
        data: {
          ...n.data,
          status: 'idle',
          executionTime: undefined,
          error: undefined,
        },
      }))
    );
    setEdges((eds) =>
      eds.map((e) => ({
        ...e,
        data: { active: false },
        animated: false,
      }))
    );
    clearLogs();
  };
  
  return (
    <div className="h-full flex flex-col md:flex-row">
      {/* Mobile Warning Banner */}
      <div className="md:hidden p-3 bg-yellow-500/10 border-b border-yellow-500/20 flex items-center gap-2 text-xs text-yellow-400">
        <AlertCircle className="w-4 h-4 flex-shrink-0" />
        <span>For best experience, use desktop. Mobile editing is limited.</span>
      </div>
      
      {/* Node Palette */}
      <AnimatePresence>
        {showNodePalette && (
          <motion.div
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="fixed md:relative w-80 max-w-[80vw] border-r border-gray-800 bg-gray-950 flex flex-col z-30 h-full"
          >
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <h3 className="font-semibold text-white">Node Palette</h3>
              <button
                onClick={() => setShowNodePalette(false)}
                className="p-1 rounded hover:bg-gray-800 text-gray-400"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
            
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                {/* Trigger Nodes */}
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Triggers
                  </div>
                  <div className="space-y-2">
                    {availableNodeTypes
                      .filter((nt) => nt.type === 'trigger')
                      .map((nodeType) => {
                        const Icon = nodeType.icon;
                        return (
                          <div
                            key={nodeType.id}
                            draggable
                            onDragStart={(e) => onDragStart(e, nodeType.id)}
                            onClick={() => addNodeToCanvas(nodeType.id)}
                            className="flex items-center gap-3 p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 cursor-grab active:cursor-grabbing transition-all hover:scale-105"
                          >
                            <div
                              className="p-2 rounded-md"
                              style={{
                                backgroundColor: `${nodeType.color}20`,
                                color: nodeType.color,
                              }}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-white">
                                {nodeType.label}
                              </div>
                              <div className="text-xs text-gray-500 truncate">
                                {nodeType.description}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
                
                {/* Processing Nodes */}
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Processing
                  </div>
                  <div className="space-y-2">
                    {availableNodeTypes
                      .filter((nt) => nt.type === 'processing')
                      .map((nodeType) => {
                        const Icon = nodeType.icon;
                        return (
                          <div
                            key={nodeType.id}
                            draggable
                            onDragStart={(e) => onDragStart(e, nodeType.id)}
                            onClick={() => addNodeToCanvas(nodeType.id)}
                            className="flex items-center gap-3 p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 cursor-grab active:cursor-grabbing transition-all hover:scale-105"
                          >
                            <div
                              className="p-2 rounded-md"
                              style={{
                                backgroundColor: `${nodeType.color}20`,
                                color: nodeType.color,
                              }}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-white">
                                {nodeType.label}
                              </div>
                              <div className="text-xs text-gray-500 truncate">
                                {nodeType.description}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
                
                {/* Action Nodes */}
                <div>
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    Actions
                  </div>
                  <div className="space-y-2">
                    {availableNodeTypes
                      .filter((nt) => nt.type === 'action')
                      .map((nodeType) => {
                        const Icon = nodeType.icon;
                        return (
                          <div
                            key={nodeType.id}
                            draggable
                            onDragStart={(e) => onDragStart(e, nodeType.id)}
                            onClick={() => addNodeToCanvas(nodeType.id)}
                            className="flex items-center gap-3 p-3 rounded-lg bg-gray-900 border border-gray-800 hover:border-gray-700 cursor-grab active:cursor-grabbing transition-all hover:scale-105"
                          >
                            <div
                              className="p-2 rounded-md"
                              style={{
                                backgroundColor: `${nodeType.color}20`,
                                color: nodeType.color,
                              }}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-white">
                                {nodeType.label}
                              </div>
                              <div className="text-xs text-gray-500 truncate">
                                {nodeType.description}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            </ScrollArea>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Canvas */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div className="h-14 md:h-16 border-b border-gray-800 bg-gray-950/50 backdrop-blur-sm flex items-center justify-between px-3 md:px-6">
          <div className="flex items-center gap-2">
            {!showNodePalette && (
              <button
                onClick={() => setShowNodePalette(true)}
                className="p-2 rounded-lg hover:bg-gray-800 text-gray-400"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            <h2 className="text-base md:text-lg font-semibold text-white">Workflow Builder</h2>
            <span className="hidden sm:inline text-xs text-gray-500">{nodes.length} nodes</span>
          </div>
          
          <div className="flex items-center gap-1 md:gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={resetWorkflow}
              disabled={isExecuting}
              className="hidden sm:flex"
            >
              Reset
            </Button>
            <Button variant="outline" size="sm" onClick={handleSave} className="hidden sm:flex">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button
              size="sm"
              onClick={simulateExecution}
              disabled={isExecuting || nodes.length === 0}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isExecuting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-1 md:mr-2 animate-spin" />
                  <span className="hidden sm:inline">Running</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-0 md:mr-2" />
                  <span className="hidden sm:inline">Run Workflow</span>
                </>
              )}
            </Button>
          </div>
        </div>
        
        {/* React Flow Canvas */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            fitView
            className="bg-gray-950"
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={20}
              size={1}
              color="#374151"
            />
            <Controls className="bg-gray-900 border-gray-800" />
            <MiniMap
              className="bg-gray-900 border-gray-800"
              nodeColor={(node) => {
                const status = node.data.status;
                if (status === 'running') return '#3b82f6';
                if (status === 'success') return '#22c55e';
                if (status === 'failed') return '#ef4444';
                return '#6b7280';
              }}
            />
          </ReactFlow>
          
          {/* Empty State */}
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <div className="text-gray-600 mb-2">
                  <Plus className="w-12 h-12 mx-auto mb-3" />
                </div>
                <div className="text-lg font-medium text-gray-400 mb-1">
                  Start Building Your Workflow
                </div>
                <div className="text-sm text-gray-600">
                  Drag nodes from the palette or click to add
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Logs Panel */}
      {showLogs && (
        <motion.div
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="fixed md:relative right-0 top-0 bottom-0 w-full sm:w-96 max-w-full md:max-w-96 border-l border-gray-800 bg-gray-950 flex flex-col z-20"
        >
          <div className="p-3 md:p-4 border-b border-gray-800 flex items-center justify-between">
            <h3 className="text-sm md:text-base font-semibold text-white">Execution Logs</h3>
            <button
              onClick={() => setShowLogs(false)}
              className="p-1 rounded hover:bg-gray-800 text-gray-400"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 p-3 md:p-4">
            <LogStream logs={executionLogs} autoScroll />
          </div>
        </motion.div>
      )}
      
      {!showLogs && (
        <button
          onClick={() => setShowLogs(true)}
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 p-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-lg z-10"
        >
          <FileText className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
