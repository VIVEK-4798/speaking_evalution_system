import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import Evaluation from "@/models/Evaluation";
import ScoreRing from "@/components/ScoreRing";
import DashboardShell from "@/components/DashboardShell";
import { ArrowLeft, Calendar, FileText, CheckCircle2, RotateCcw } from "lucide-react";

export const metadata = {
  title: "Evaluation Result - TalkEval",
};

interface ResultPageProps {
  params: Promise<{ id: string }>;
}

export default async function ResultPage({ params }: ResultPageProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const { id } = await params;

  await connectToDatabase();
  const evaluation = await Evaluation.findById(id);

  // Secure route checks: ensure the evaluation exists and belongs to this user
  if (!evaluation || evaluation.userId.toString() !== session.user.id) {
    notFound();
  }

  const wordCount = evaluation.transcript.split(/\s+/).length;

  return (
    <DashboardShell title="Practice Evaluation" userName={session.user.name}>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        {/* Navigation header */}
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>

        {/* Evaluation Header details */}
        <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#FFF5DC] text-xs font-bold text-[#F5B800] rounded-full uppercase tracking-wider">
                Practice Session Complete
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug">
                {evaluation.topic}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-[#64748B]">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {new Date(evaluation.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <FileText className="h-4 w-4" />
                  {wordCount} Words
                </span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/speaking"
                className="flex items-center gap-2 px-5 py-3 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-sm font-bold shadow-sm hover:shadow transition-all hover-lift cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Try Another Cue Card
              </Link>
            </div>
          </div>

          {/* Scores Overview Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#E7EAF0]">
            <ScoreRing score={evaluation.overallScore} label="Overall Score" size="lg" />
            <ScoreRing score={evaluation.grammarScore} label="Grammar Accuracy" size="lg" />
            <ScoreRing score={evaluation.vocabularyScore} label="Lexical Range" size="lg" />
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Panel 1: Your Speech Transcript */}
          <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2 border-b border-[#E7EAF0] pb-3">
              <FileText className="h-5 w-5 text-[#F5B800]" />
              Speech Transcript
            </h2>
            <div className="flex-1 text-[#0F172A] text-base leading-relaxed whitespace-pre-wrap bg-[#FAFAFC] p-5 rounded-2xl border border-[#E7EAF0] min-h-[220px]">
              {evaluation.transcript}
            </div>
            <p className="text-xs text-[#64748B] italic">
              Note: This transcription is generated dynamically. Check below for actionable vocabulary and grammar recommendations.
            </p>
          </div>

          {/* Panel 2: Suggestions & Analysis */}
          <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2 border-b border-[#E7EAF0] pb-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Suggestions for Improvement
            </h2>

            {evaluation.suggestions && evaluation.suggestions.length > 0 ? (
              <ul className="space-y-4">
                {evaluation.suggestions.map((suggestion: string, idx: number) => (
                  <li
                    key={idx}
                    className="p-4 bg-[#FAFAFC] border border-[#E7EAF0] rounded-2xl flex gap-3 text-sm text-[#0F172A]"
                  >
                    <span className="flex items-center justify-center w-6 h-6 bg-[#FFF5DC] text-[#F5B800] font-extrabold text-xs rounded-full shrink-0">
                      {idx + 1}
                    </span>
                    <span className="leading-normal">{suggestion}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[#64748B] text-sm">
                Excellent job! Gemini did not find any major errors or suggested improvements. Keep practicing!
              </p>
            )}
          </div>
        </div>
      </main>
    </DashboardShell>
  );
}
