"use client";

import React from "react";

interface DifficultySelectorProps {
  difficulty: string;
  onDifficultyChange: (diff: string) => void;
  onGenerateNew: () => void;
  disabled?: boolean;
}

const difficulties = [
  { id: "easy", label: "Easy", clues: "40-45" },
  { id: "medium", label: "Medium", clues: "30-35" },
  { id: "hard", label: "Hard", clues: "20-25" },
  { id: "evil", label: "Evil", clues: "15-20" },
];

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  difficulty,
  onDifficultyChange,
  onGenerateNew,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-black">Difficulty</h3>
        <p className="text-xs text-gray-500">Pick a challenge and generate a puzzle</p>
      </div>

      {/* Horizontal difficulty row */}
      <div className="flex gap-3 overflow-x-auto pb-1">
        {difficulties.map((d) => (
          <button
            key={d.id}
            onClick={() => {
              onDifficultyChange(d.id);
              onGenerateNew();
            }}
            disabled={disabled}
            className={`min-w-[92px] flex-shrink-0 px-3 py-2 rounded-lg text-left text-sm font-medium transition-shadow ${
              difficulty === d.id
                ? "bg-black text-white shadow-md"
                : "bg-white border border-gray-200 text-black hover:shadow-sm"
            } disabled:opacity-50`}
          >
            <div className="leading-tight">{d.label}</div>
            <div className="text-[11px] text-gray-400 mt-1">{d.clues} clues</div>
          </button>
        ))}
      </div>

      {/* New Puzzle button (full width inside card, but visually subtle) */}
      <div className="mt-4">
        <button
          onClick={onGenerateNew}
          disabled={disabled}
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm font-semibold hover:shadow-sm active:scale-[0.99] disabled:opacity-50"
        >
          New Puzzle
        </button>
      </div>
    </div>
  );
};
