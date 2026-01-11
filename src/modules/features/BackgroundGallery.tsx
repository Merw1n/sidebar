import { cn } from '@/lib/utils'
import { BackgroundCard } from '../components/BackgroundCard'

interface BackgroundImage {
  id: string
  url: string
  isDefault?: boolean
  isGenerating?: boolean
  progress?: number
}

interface BackgroundGalleryProps {
  backgrounds: BackgroundImage[]
  selectedId: string | null
  onSelect: (id: string) => void
  className?: string
}

export const BackgroundGallery = ({
  backgrounds,
  selectedId,
  onSelect,
  className,
}: BackgroundGalleryProps) => {
  return (
    <div className={cn('grid grid-cols-3 gap-3', className)}>
      {backgrounds.map((background) => (
        <BackgroundCard
          key={background.id}
          background={background}
          isSelected={selectedId === background.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
