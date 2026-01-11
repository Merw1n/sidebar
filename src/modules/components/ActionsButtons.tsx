import { ActionButton } from '@/components/ui'
import { ActionBackIcon, ActionNextIcon } from '@/components/icons'

interface ActionsButtonsProps {
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
  disabled?: boolean
}

export const ActionsButtons = ({
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  disabled,
}: ActionsButtonsProps) => {
  return (
    <div className="flex items-center gap-2">
      <ActionButton
        onClick={onUndo}
        variant="ghost"
        size="icon"
        disabled={disabled || !canUndo}
        aria-label="Undo"
        className="group"
      >
        <ActionBackIcon
          className="w-5 h-5 transition-colors group-hover:!text-black"
          style={{ color: '#CAD4DD' }}
        />
      </ActionButton>
      <ActionButton
        onClick={onRedo}
        variant="ghost"
        size="icon"
        disabled={disabled || !canRedo}
        aria-label="Redo"
        className="group"
      >
        <ActionNextIcon
          className="w-5 h-5 transition-colors group-hover:!text-black"
          style={{ color: '#CAD4DD' }}
        />
      </ActionButton>
    </div>
  )
}
