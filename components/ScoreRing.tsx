"use client";

import React from "react";

interface ScoreRingProps {
  score: number;
  label: string;
  size?: "sm" | "md" | "lg";
}

export default function ScoreRing({ score, label, size = "md" }: ScoreRingProps) {
  // Define sizes
  const dimensions = {
    sm: { radius: 30, stroke: 6, textClass: "text-lg font-bold", labelClass: "text-xs font-semibold text-[#64748B]", box: 80 },
    md: { radius: 50, stroke: 8, textClass: "text-2xl font-extrabold", labelClass: "text-sm font-semibold text-[#64748B]", box: 120 },
    lg: { radius: 70, stroke: 12, textClass: "text-4xl font-extrabold", labelClass: "text-base font-semibold text-[#64748B]", box: 170 },
  }[size];

  const circumference = 2 * Math.PI * dimensions.radius;
  
  // Calculate offset directly during render to prevent state cascading renders
  const progress = Math.min(Math.max(score, 0), 100);
  const offset = circumference - (progress / 100) * circumference;

  // Determine colors based on score matching the specific status colors (Green, Blue, Orange, Gray)
  const getColor = (val: number) => {
    if (val >= 80) return "text-emerald-500 stroke-emerald-500";
    if (val >= 60) return "text-blue-500 stroke-blue-500";
    if (val >= 40) return "text-[#F5B800] stroke-[#F5B800]";
    return "text-slate-400 stroke-slate-350";
  };

  const getBgColor = (val: number) => {
    if (val >= 80) return "stroke-emerald-100/50 dark:stroke-emerald-950/10";
    if (val >= 60) return "stroke-blue-100/50 dark:stroke-blue-950/10";
    if (val >= 40) return "stroke-amber-100/50 dark:stroke-amber-950/10";
    return "stroke-slate-100 dark:stroke-slate-800/30";
  };

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <div className="relative" style={{ width: dimensions.box, height: dimensions.box }}>
        <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${dimensions.box} ${dimensions.box}`}>
          {/* Background circle */}
          <circle
            className={`transition-colors duration-500 ${getBgColor(score)}`}
            strokeWidth={dimensions.stroke}
            fill="transparent"
            r={dimensions.radius}
            cx={dimensions.box / 2}
            cy={dimensions.box / 2}
          />
          {/* Animated Foreground circle */}
          <circle
            className={`transition-all duration-1000 ease-out ${getColor(score)}`}
            strokeWidth={dimensions.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="transparent"
            r={dimensions.radius}
            cx={dimensions.box / 2}
            cy={dimensions.box / 2}
          />
        </svg>
        {/* Score text inside ring */}
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className={`tracking-tight ${dimensions.textClass} ${
            score >= 80 ? "text-emerald-600" : score >= 60 ? "text-blue-650" : score >= 40 ? "text-[#E0B600]" : "text-slate-500"
          }`}>
            {score}%
          </span>
        </div>
      </div>
      <span className={dimensions.labelClass}>{label}</span>
    </div>
  );
}
