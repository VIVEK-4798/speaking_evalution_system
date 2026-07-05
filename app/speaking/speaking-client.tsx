"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getRandomTopic } from "@/lib/topics";
import { submitEvaluation } from "@/app/actions/evaluation";
import TopicSelector from "@/components/TopicSelector";
import SpeechRecognizer from "@/components/SpeechRecognizer";
import DashboardShell from "@/components/DashboardShell";
import { AlertTriangle } from "lucide-react";

interface SpeakingClientProps {
  userName?: string | null;
}

export default function SpeakingClient({ userName }: SpeakingClientProps) {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Set initial topic on mount to prevent server hydration mismatches
  useEffect(() => {
    requestAnimationFrame(() => {
      setTopic(getRandomTopic());
    });
  }, []);

  const handleRollNewTopic = () => {
    setError(null);
    setTopic(getRandomTopic());
  };

  const handleSubmitSpeech = async (transcript: string, audioBase64?: string, mimeType?: string) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await submitEvaluation(topic, transcript, audioBase64, mimeType);

      if (res.success && res.evaluationId) {
        router.push(`/result/${res.evaluationId}`);
      } else {
        setError(res.error || "An error occurred during evaluation.");
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to connect to the evaluation service. Please check your connection.");
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardShell title="Speaking Practice" userName={userName}>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        {/* Page Headings */}
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
            Speaking Practice Room
          </h1>
          <p className="text-sm text-[#64748B]">
            Practice on IELTS/TOEFL topics, record your voice, and read your grammar feedback instantly.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-sm text-rose-800 animate-shake">
            <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500" />
            <div>{error}</div>
          </div>
        )}

        {/* Topic Selection */}
        {topic ? (
          <TopicSelector topic={topic} onRollNew={handleRollNewTopic} />
        ) : (
          <div className="h-32 bg-white border border-[#E7EAF0] animate-pulse rounded-2xl" />
        )}

        {/* Recording Workspace */}
        <SpeechRecognizer onSubmit={handleSubmitSpeech} isSubmitting={isSubmitting} />
      </main>
    </DashboardShell>
  );
}
