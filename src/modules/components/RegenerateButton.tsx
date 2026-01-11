import { ActionButton } from '@/components/ui/ActionButton'
import { AiRegenerateIcon } from '@/components/icons'

interface RegenerateButtonProps {
  onClick: () => void
  disabled?: boolean
}

export const RegenerateButton = ({ onClick, disabled }: RegenerateButtonProps) => {
  return (
    <ActionButton
      onClick={onClick}
      disabled={disabled}
      variant="default"
      size="default"
      className="w-fit"
      aria-label="Regenerate prompt"
    >
      <AiRegenerateIcon className="w-[18px] h-[18px]" />
      <span className="text-xs font-[600] text-black font-italian">
        Regenerate
      </span>
    </ActionButton>
  )
}
