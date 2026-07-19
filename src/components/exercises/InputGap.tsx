import { Check, X } from "lucide-react";

interface InputGapProps {
  userVal: string,
  handleInputChange: (gapKey: string, val: string) => void,
  handleGapClick: (gapKey: string) => void,
  gapKey: string,
  text?: string;
  isSubmitted: boolean;
  isGapCorrectVal: boolean;
  explaination?: string;
  topIcon?: string;
  
}

export default function InputGap({ userVal, handleInputChange, handleGapClick, gapKey, text, isSubmitted,isGapCorrectVal,explaination,topIcon}: InputGapProps) {
  return (
    <span className="inline-block mx-1.5 relative select-none">
      <input
        type="text"
        placeholder="..."
        disabled={isSubmitted}
        value={userVal}
        onChange={(e) => handleInputChange(gapKey, e.target.value)}
        onClick={() => handleGapClick(gapKey)}
        className={`w-32 tahhInputGap ${
          isSubmitted
            ? isGapCorrectVal
              ? "tahhInputGapCorrect"
              : "tahhInputGapWrong"
            : ""
        }`}
      />
      <span className={`tahhIconResultLeft ${isSubmitted? (isGapCorrectVal ? "text-emerald-600" : "text-rose-600"):""}  ${topIcon}`} >
        {text}
        {isSubmitted && (isGapCorrectVal ? (
          <Check size={11}  />
        ) : (
          <X size={11} />
        ))}
      </span>
    </span>

  );
}
