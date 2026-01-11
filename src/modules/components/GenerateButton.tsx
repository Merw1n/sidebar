import { AiGenerateIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface GenerateButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isGenerating?: boolean;
}

const GenerateButton = ({ onClick, disabled, isGenerating }: GenerateButtonProps) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className="w-full h-12 bg-black hover:bg-black/90 text-white rounded-[100px] font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed font-italian"
    >
      <div className="flex items-center gap-2">
        <AiGenerateIcon className="w-[16px] h-[16px]" />
        <span>{isGenerating ? "Generating..." : "Generate BG for 1 credit"}</span>
      </div>
    </Button>
  );
};

export { GenerateButton };
