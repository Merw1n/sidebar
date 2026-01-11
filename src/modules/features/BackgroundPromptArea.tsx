import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { PromptTextArea, useTextAreaHistory } from "../components/PromptTextArea";
import { RegenerateButton } from "../components/RegenerateButton";
import { ActionsButtons } from "../components/ActionsButtons";

interface BackgroundPromptAreaProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onRegenerate: () => void;
  isGenerating?: boolean;
  className?: string;
}

export const BackgroundPromptArea = forwardRef<
  HTMLDivElement,
  BackgroundPromptAreaProps
>(({ label, value, onChange, onRegenerate, isGenerating, className }, ref) => {
  const {
    currentValue,
    handleTextChange,
    handleUndo,
    handleRedo,
    canUndo,
    canRedo,
  } = useTextAreaHistory(value);

  return (
    <div ref={ref} className={cn("flex flex-col gap-3", className)}>
      <label className="text-sm font-semibold text-black font-italian">
        {label}
      </label>

      <div className="relative flex flex-col border border-[#F2F4F6] rounded-xl bg-white overflow-hidden">
        <PromptTextArea
          value={currentValue}
          onChange={(newValue) => handleTextChange(newValue, onChange)}
        />

        <div
          className="relative flex items-center justify-between gap-6 py-[9px] px-4 border-t-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 30%, rgba(255, 255, 255, 1) 100%)",
            borderRadius: "0 0 12px 12px",
          }}
        >
          <RegenerateButton onClick={onRegenerate} disabled={isGenerating} />

          <ActionsButtons
            onUndo={() => handleUndo(onChange)}
            onRedo={() => handleRedo(onChange)}
            canUndo={canUndo}
            canRedo={canRedo}
            disabled={isGenerating}
          />
        </div>
      </div>
    </div>
  );
});

BackgroundPromptArea.displayName = "BackgroundPromptArea";
