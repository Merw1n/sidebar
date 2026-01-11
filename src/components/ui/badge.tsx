import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export const Badge = ({ children, className }: BadgeProps) => {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-1 py-1.5 bg-white border border-black/5 rounded-[5px] height-[50px]',
        className
      )}
      style={{
        backdropFilter: 'blur(15px)',
      }}
    >
      <span className="text-[10px] font-bold uppercase text-[#404040] leading-[1.2em] font-italian">
        {children}
      </span>
    </div>
  )
}
