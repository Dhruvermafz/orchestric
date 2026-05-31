import { create } from 'zustand';

export const useOSStore = create((set, get) => ({
  osMode: false,
  windows: [],
  activeWindowId: null,
  nextZIndex: 100,
  startMenuOpen: false,
  
  // Toggle OS Mode
  toggleOSMode: () => set((state) => ({ osMode: !state.osMode })),
  setOSMode: (mode) => set({ osMode: mode }),
  
  // Window Management
  openWindow: (window) => {
    const { windows, nextZIndex } = get();
    const existingWindow = windows.find(w => w.id === window.id);
    
    if (existingWindow) {
      // Window already open, just bring to front
      set({
        windows: windows.map(w => 
          w.id === window.id ? { ...w, minimized: false, zIndex: nextZIndex } : w
        ),
        activeWindowId: window.id,
        nextZIndex: nextZIndex + 1,
      });
    } else {
      // Open new window
      const newWindow = {
        ...window,
        zIndex: nextZIndex,
        minimized: false,
        maximized: false,
        x: 50 + windows.length * 30,
        y: 50 + windows.length * 30,
        width: 1000,
        height: 600,
      };
      
      set({
        windows: [...windows, newWindow],
        activeWindowId: window.id,
        nextZIndex: nextZIndex + 1,
      });
    }
  },
  
  closeWindow: (windowId) => set((state) => ({
    windows: state.windows.filter(w => w.id !== windowId),
    activeWindowId: state.activeWindowId === windowId ? null : state.activeWindowId,
  })),
  
  minimizeWindow: (windowId) => set((state) => ({
    windows: state.windows.map(w => 
      w.id === windowId ? { ...w, minimized: true } : w
    ),
  })),
  
  maximizeWindow: (windowId) => set((state) => ({
    windows: state.windows.map(w => 
      w.id === windowId ? { ...w, maximized: !w.maximized } : w
    ),
  })),
  
  restoreWindow: (windowId) => {
    const { windows, nextZIndex } = get();
    set({
      windows: windows.map(w => 
        w.id === windowId ? { ...w, minimized: false, zIndex: nextZIndex } : w
      ),
      activeWindowId: windowId,
      nextZIndex: nextZIndex + 1,
    });
  },
  
  setActiveWindow: (windowId) => {
    const { nextZIndex } = get();
    set((state) => ({
      windows: state.windows.map(w => 
        w.id === windowId ? { ...w, zIndex: nextZIndex } : w
      ),
      activeWindowId: windowId,
      nextZIndex: nextZIndex + 1,
    }));
  },
  
  updateWindowPosition: (windowId, x, y) => set((state) => ({
    windows: state.windows.map(w => 
      w.id === windowId ? { ...w, x, y } : w
    ),
  })),
  
  updateWindowSize: (windowId, width, height) => set((state) => ({
    windows: state.windows.map(w => 
      w.id === windowId ? { ...w, width, height } : w
    ),
  })),
  
  // Start Menu
  toggleStartMenu: () => set((state) => ({ startMenuOpen: !state.startMenuOpen })),
  setStartMenuOpen: (open) => set({ startMenuOpen: open }),
}));
