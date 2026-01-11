interface LoadingIndicatorProps {
  progress: number // 0-100
  timeRemaining?: string
}

export const LoadingIndicator = ({
  progress,
  timeRemaining = '1 minute left'
}: LoadingIndicatorProps) => {
  const circumference = 2 * Math.PI * 31.5
  const strokeDashoffset = circumference - (progress / 100) * circumference

  return (
    <div className={`relative w-full h-full rounded-xl overflow-hidden`}>
      <div className="absolute inset-0 bg-black backdrop-blur-sm" />

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[65px] h-[65px]">
        <svg
          width="65"
          height="65"
          viewBox="0 0 65 65"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transform -rotate-90"
        >
          <circle
            cx="32.5"
            cy="32.5"
            r="31.5"
            stroke="white"
            strokeWidth="3"
            fill="none"
            opacity="0.3"
          />
          <circle
            cx="32.5"
            cy="32.5"
            r="31.5"
            stroke="#5BF0A5"
            strokeWidth="3"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300"
          />
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-medium text-white font-italian leading-[1em]">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      <div className="absolute bottom-[13px] left-0 right-0 flex justify-center">
        <span className="text-xs font-semibold text-white whitespace-nowrap font-italian leading-[1em]">
          {timeRemaining}
        </span>
      </div>
    </div>
  )
}
