import { useState, useRef } from 'react'

interface PromptTextAreaProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export const useTextAreaHistory = (initialValue: string) => {
  const [history, setHistory] = useState<string[]>([initialValue])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [currentValue, setCurrentValue] = useState(initialValue)
  const isUndoRedoAction = useRef(false)
  const debounceTimer = useRef<ReturnType<typeof setTimeout>>()

  const handleTextChange = (newValue: string, onChange: (value: string) => void) => {
    setCurrentValue(newValue)
    onChange(newValue)

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }

    debounceTimer.current = setTimeout(() => {
      if (!isUndoRedoAction.current && newValue !== history[historyIndex]) {
        const newHistory = history.slice(0, historyIndex + 1)
        newHistory.push(newValue)
        setHistory(newHistory)
        setHistoryIndex(newHistory.length - 1)
      }
    }, 500)
  }

  const handleUndo = (onChange: (value: string) => void) => {
    if (historyIndex > 0) {
      isUndoRedoAction.current = true
      const newIndex = historyIndex - 1
      const newValue = history[newIndex]
      setHistoryIndex(newIndex)
      setCurrentValue(newValue)
      onChange(newValue)
      setTimeout(() => {
        isUndoRedoAction.current = false
      }, 0)
    }
  }

  const handleRedo = (onChange: (value: string) => void) => {
    if (historyIndex < history.length - 1) {
      isUndoRedoAction.current = true
      const newIndex = historyIndex + 1
      const newValue = history[newIndex]
      setHistoryIndex(newIndex)
      setCurrentValue(newValue)
      onChange(newValue)
      setTimeout(() => {
        isUndoRedoAction.current = false
      }, 0)
    }
  }

  const canUndo = historyIndex > 0
  const canRedo = historyIndex < history.length - 1

  return {
    currentValue,
    handleTextChange,
    handleUndo,
    handleRedo,
    canUndo,
    canRedo,
  }
}

export const PromptTextArea = ({
  value,
  onChange,
  placeholder = 'Describe your background animation...'
}: PromptTextAreaProps) => {
  return (
    <div className="px-4 pt-4 pb-0 max-h-[195px] overflow-y-auto">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[116px] text-sm leading-[1.4] resize-none border-none outline-none bg-transparent text-black font-italian font-medium"
        placeholder={placeholder}
        aria-label="Background description"
      />
    </div>
  )
}
