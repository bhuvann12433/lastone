"use client";

import React from "react";

interface NumberPadProps {
  onNumberSelect: (num: number) => void;
  onDelete: () => void;
  disabled?: boolean;
}

export const NumberPad: React.FC<NumberPadProps> = ({
  onNumberSelect,
  onDelete,
  disabled = false,
}) => {
  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Input Numbers</h3>

      <div className="bg-white rounded-lg p-3 shadow-sm">
        {/* single-line number row (responsive) */}
        <div className="flex gap-2">
          {Array.from({ length: 9 }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => onNumberSelect(num)}
              disabled={disabled}
              className="flex-1 min-w-[0] h-10 bg-white border border-gray-200 rounded-lg font-bold text-base hover:shadow-sm active:scale-[0.99] disabled:opacity-50"
            >
              {num}
            </button>
          ))}
        </div>

        {/* Delete - centered below */}
        <div className="mt-3">
          <button
            onClick={onDelete}
            disabled={disabled}
            className="w-full h-10 bg-black text-white rounded-lg font-semibold hover:opacity-95 active:scale-[0.99] disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
