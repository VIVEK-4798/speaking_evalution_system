"use client";

import React, { useState } from "react";
import { BookOpen, RefreshCw } from "lucide-react";

interface TopicSelectorProps {
  topic: string;
  onRollNew: () => void;
}

export default function TopicSelector({ topic, onRollNew }: TopicSelectorProps) {
  const [isRotating, setIsRotating] = useState(false);

  const handleRollClick = () => {
    setIsRotating(true);
    onRollNew();
    setTimeout(() => {
      setIsRotating(false);
    }, 600);
  };

  return (
    <div className="w-full bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm transition-all duration-200">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl shrink-0">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#F5B800] uppercase tracking-wider">
              Selected Topic
            </span>
            <h2 className="mt-1 text-lg sm:text-xl font-bold text-[#0F172A] leading-snug">
              {topic}
            </h2>
          </div>
        </div>

        <button
          onClick={handleRollClick}
          className="flex items-center justify-center gap-2 self-end sm:self-start px-4 py-2.5 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-sm font-bold shadow-sm hover:shadow active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
        >
          <RefreshCw className={`h-4 w-4 text-white ${isRotating ? "animate-spin" : ""}`} />
          Roll New Topic
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="bg-[#FAFAFC] text-[#64748B] border border-[#E7EAF0] px-3 py-1.5 rounded-full">Speaking Practice</span>
        <span className="bg-[#FAFAFC] text-[#64748B] border border-[#E7EAF0] px-3 py-1.5 rounded-full">IELTS / TOEFL Format</span>
        <span className="bg-[#FAFAFC] text-[#64748B] border border-[#E7EAF0] px-3 py-1.5 rounded-full">100-200 Words Goal</span>
      </div>
    </div>
  );
}
