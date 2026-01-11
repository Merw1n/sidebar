import { X } from "lucide-react";
import { IconButton } from "@/components/ui/icon-button";
import { useBackgroundStore } from "@/store/useBackgroundStore";
import { cn } from "@/lib/utils";
import { BackgroundGallery, BackgroundPromptArea } from "../features";
import { GenerateButton } from "../components";

interface BackgroundSidebarProps {
  className?: string;
}

export const BackgroundSidebar = ({ className }: BackgroundSidebarProps) => {
  const {
    isOpen,
    prompt,
    isGenerating,
    backgrounds,
    selectedBackground,
    closeSidebar,
    setPrompt,
    generateBackground,
    regeneratePrompt,
    selectBackground,
  } = useBackgroundStore();

  if (!isOpen) return null;

  const handleGenerate = async () => {
    await generateBackground();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/20 z-40 animate-in fade-in duration-200"
        onClick={closeSidebar}
        aria-hidden="true"
      />

      <div
        className={cn(
          "fixed right-0 top-0 h-screen w-[400px] bg-white shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300 px-5 py-8 space-y-6",
          className
        )}
        role="dialog"
        aria-label="Background generation sidebar"
      >
        <header className="flex items-center justify-between">
          <h1 className="text-[22px] font-bold leading-tight text-black font-italian">
            Change background
          </h1>
          <IconButton
            variant="ghost"
            size="sm"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </IconButton>
        </header>

        <div className="flex-1 overflow-y-auto scrollbar-custom">
          <div className="space-y-6">
            <div className="flex gap-6 flex-col">
              <BackgroundPromptArea
                label="Background idea"
                value={prompt}
                onChange={setPrompt}
                onRegenerate={regeneratePrompt}
                isGenerating={isGenerating}
              />

              <GenerateButton
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                isGenerating={isGenerating}
              />
            </div>

            <div className="pt-4 px-1">
              <h2 className="text-sm font-semibold text-black mb-[10px] font-italian">
                Your backgrounds
              </h2>
              <BackgroundGallery
                backgrounds={backgrounds}
                selectedId={selectedBackground}
                onSelect={selectBackground}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
