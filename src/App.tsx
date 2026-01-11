import { useBackgroundStore } from '@/store/useBackgroundStore'
import { Button } from '@/components/ui/button'
import { BackgroundSidebar } from './modules'

const App = () => {
  const { openSidebar } = useBackgroundStore()

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <div className="container mx-auto p-8">
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button onClick={openSidebar} variant="outline">
              Open Background Sidebar
            </Button>
          </div>
        </header>
      </div>

      <BackgroundSidebar />
    </div>
  )
}

export default App
