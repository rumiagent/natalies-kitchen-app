import React from 'react';

interface SuggestionChipsProps {
  suggestions: string[];
  onChipClick: (text: string) => void;
}

const SuggestionChips: React.FC<SuggestionChipsProps> = ({ suggestions, onChipClick }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onChipClick(suggestion)}
          className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 font-body text-sm hover:bg-primary hover:text-background transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 active:scale-95 shadow-sm"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
};

export default SuggestionChips;
