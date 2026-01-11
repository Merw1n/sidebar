import { create } from 'zustand'

interface BackgroundImage {
  id: string
  url: string
  isDefault?: boolean
  isGenerating?: boolean
  progress?: number
}

interface BackgroundGenerationState {
  isOpen: boolean
  prompt: string
  isGenerating: boolean
  backgrounds: BackgroundImage[]
  selectedBackground: string | null
  openSidebar: () => void
  closeSidebar: () => void
  setPrompt: (prompt: string) => void
  generateBackground: () => Promise<void>
  regeneratePrompt: () => void
  selectBackground: (id: string) => void
}

const mockBackgrounds: BackgroundImage[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400',
    isDefault: true,
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400',
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400',
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=400',
  },
]

export const useBackgroundStore = create<BackgroundGenerationState>((set, get) => ({
  isOpen: false,
  prompt: '',
  isGenerating: false,
  backgrounds: mockBackgrounds,
  selectedBackground: null,

  openSidebar: () => set({ isOpen: true }),
  
  closeSidebar: () => set({ isOpen: false }),
  
  setPrompt: (prompt) => set({ prompt }),
  
  generateBackground: async () => {
    const newId = Date.now().toString()
    
    const newBackground: BackgroundImage = {
      id: newId,
      url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400',
      isGenerating: true,
      progress: 0,
    }
    
    set((state) => ({
      backgrounds: [newBackground, ...state.backgrounds],
      isGenerating: true,
    }))
    
    const duration = 10000 
    const interval = 100 
    const steps = duration / interval
    const progressIncrement = 100 / steps
    
    let currentProgress = 0
    
    const progressInterval = setInterval(() => {
      currentProgress += progressIncrement
      
      if (currentProgress >= 100) {
        clearInterval(progressInterval)
        
        set((state) => ({
          backgrounds: state.backgrounds.map((bg) =>
            bg.id === newId
              ? { ...bg, isGenerating: false, progress: 100 }
              : bg
          ),
          isGenerating: false,
        }))
      } else {
        set((state) => ({
          backgrounds: state.backgrounds.map((bg) =>
            bg.id === newId
              ? { ...bg, progress: Math.min(currentProgress, 100) }
              : bg
          ),
        }))
      }
    }, interval)
  },
  
  regeneratePrompt: () => {
    const state = get()
    
    if (state.backgrounds.length === 0) return
    
    const firstBackground = state.backgrounds[0]
    
    if (firstBackground.isGenerating || firstBackground.id === state.backgrounds[0].id) {
      set((state) => ({
        backgrounds: state.backgrounds.slice(1),
      }))
      
      get().generateBackground()
    }
  },
  
  selectBackground: (id) => set({ selectedBackground: id }),
}))
