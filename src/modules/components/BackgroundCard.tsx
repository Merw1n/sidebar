import { cn } from '@/lib/utils'
import { Badge, LoadingIndicator } from '@/components/ui'

interface BackgroundImage {
  id: string
  url: string
  isDefault?: boolean
  isGenerating?: boolean
  progress?: number
}

interface BackgroundCardProps {
  background: BackgroundImage
  isSelected: boolean
  onSelect: (id: string) => void
}

export const BackgroundCard = ({
  background,
  isSelected,
  onSelect,
}: BackgroundCardProps) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(background.id)}
      className={cn(
        'relative aspect-[112/198] rounded-xl overflow-hidden group transition-all',
        'hover:scale-105 focus:outline-none'
      )}
      aria-label={`Select background ${background.id}`}
      aria-pressed={isSelected}
    >
      <img
        src={background.url}
        alt={`Background ${background.id}`}
        className="w-full h-full object-cover"
        loading="lazy"
      />

      <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
        <img
          src="/images/Girl.png"
          alt="Girl"
          className="h-full w-auto object-contain object-bottom"
        />
      </div>

      {background.isGenerating && (
        <div className="absolute inset-0">
          <LoadingIndicator
            progress={background.progress || 0}
            timeRemaining="1 minute left"
          />
        </div>
      )}

      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />

      {isSelected && (
        <div className="absolute inset-0 border-2 border-black rounded-xl pointer-events-none" />
      )}

      {background.isDefault && (
        <div className="absolute top-2 left-2">
          <Badge>default</Badge>
        </div>
      )}
    </button>
  )
}
