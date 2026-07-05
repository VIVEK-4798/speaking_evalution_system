/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, RotateCcw, AlertTriangle, FileText, Radio, Square, Keyboard } from "lucide-react";

interface SpeechRecognizerProps {
  onSubmit: (transcript: string, audioBase64?: string, mimeType?: string) => Promise<void>;
  isSubmitting: boolean;
}

type PracticeMode = "text-input" | "voice-recorder";

export default function SpeechRecognizer({ onSubmit, isSubmitting }: SpeechRecognizerProps) {
  // Common states
  const [mode, setMode] = useState<PracticeMode>("text-input");
  const [transcript, setTranscript] = useState("");
  const [speechError, setSpeechError] = useState<string | null>(null);

  // Voice Recorder (MediaRecorder) states
  const [isAudioRecording, setIsAudioRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Voice Recorder: Timer increment logic
  useEffect(() => {
    if (isAudioRecording) {
      timerIntervalRef.current = setInterval(() => {
        setRecordingDuration((prev) => {
          if (prev >= 120) { // Limit to 2 minutes
            stopAudioRecording();
            return 120;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    }

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [isAudioRecording]);

  // Clean resources on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  // Voice Recorder: Start MediaRecorder recording
  const startAudioRecording = async () => {
    setSpeechError(null);
    setAudioBlob(null);
    setRecordingDuration(0);
    audioChunksRef.current = [];

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const options = { mimeType: "audio/webm" };
      
      let recorder: MediaRecorder;
      try {
        recorder = new MediaRecorder(stream, options);
      } catch {
        // Fallback for Safari/browsers that don't support audio/webm
        recorder = new MediaRecorder(stream);
      }

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || "audio/webm";
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        setAudioBlob(blob);
        
        // Stop all track streams to release microphone hardware
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250); // Slice audio chunks every 250ms
      setIsAudioRecording(true);
    } catch (err: any) {
      console.error("Microphone access error:", err);
      setSpeechError("Could not access microphone. Please confirm browser recording permissions.");
    }
  };

  // Voice Recorder: Stop recording (hoisted function definition)
  function stopAudioRecording() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsAudioRecording(false);
  }

  const handleClear = () => {
    setTranscript("");
    setAudioBlob(null);
    setRecordingDuration(0);
    setSpeechError(null);
    
    if (isAudioRecording) {
      stopAudioRecording();
    }
  };

  const handleModeChange = (newMode: PracticeMode) => {
    handleClear();
    setMode(newMode);
  };

  const handleSubmit = async () => {
    // 1. Voice Recorder flow
    if (mode === "voice-recorder" && audioBlob) {
      setIsAudioRecording(false);
      
      // Read audio blob as base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(",")[1];
        await onSubmit("", base64String, audioBlob.type);
      };
      reader.readAsDataURL(audioBlob);
      return;
    }

    // 2. Text Input flow
    if (transcript.trim().length < 10) return;
    await onSubmit(transcript);
  };

  // Format recording timer helper
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Pure word computations
  const cleanTranscript = transcript.trim();
  const wordCount = cleanTranscript ? cleanTranscript.split(/\s+/).length : 0;
  const wordGoalMin = 100;
  const wordGoalMax = 200;
  const progressPercent = Math.min((wordCount / wordGoalMax) * 100, 100);

  const getWordCountColor = () => {
    if (wordCount < wordGoalMin) return "text-amber-500";
    if (wordCount <= wordGoalMax) return "text-emerald-500";
    return "text-[#F5B800]";
  };

  return (
    <div className="w-full bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      {/* Mode Switcher Tabs */}
      <div className="flex bg-[#FAFAFC] p-1 rounded-2xl w-full sm:w-fit border border-[#E7EAF0]">
        <button
          onClick={() => handleModeChange("text-input")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            mode === "text-input"
              ? "bg-white text-[#F5B800] shadow-sm"
              : "text-[#64748B] hover:text-[#0F172A]"
          }`}
        >
          <Keyboard className="h-4 w-4" />
          Type Response
        </button>
        <button
          onClick={() => handleModeChange("voice-recorder")}
          className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
            mode === "voice-recorder"
              ? "bg-white text-[#F5B800] shadow-sm"
              : "text-[#64748B] hover:text-[#0F172A]"
          }`}
        >
          <Radio className="h-4 w-4" />
          Record Voice
        </button>
      </div>

      {/* Mic access Error alert for Voice Recorder mode */}
      {speechError && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex gap-3 text-sm text-rose-800">
          <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500" />
          <div>
            <span className="font-bold">Microphone Error:</span> {speechError}
          </div>
        </div>
      )}

      {/* VOICE RECORDER WORKSPACE */}
      {mode === "voice-recorder" && (
        <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#E7EAF0] rounded-2xl bg-[#FAFAFC] space-y-4">
          {/* Animated audio wave when recording audio */}
          {isAudioRecording ? (
            <div className="flex justify-center items-center gap-1.5 h-12">
              {[...Array(9)].map((_, i) => {
                const height = i % 3 === 0 ? 24 : i % 3 === 1 ? 40 : 16;
                return (
                  <span
                    key={i}
                    className="w-1.5 bg-[#F5B800] rounded-full animate-pulse"
                    style={{
                      height: `${height}px`,
                      animationDelay: `${i * 150}ms`,
                      animationDuration: "0.6s",
                    }}
                  />
                );
              })}
            </div>
          ) : audioBlob ? (
            <div className="flex flex-col items-center text-center space-y-2">
              <span className="p-3.5 bg-[#FFF5DC] text-[#F5B800] rounded-full shadow-inner animate-bounce">
                <Send className="h-6 w-6" />
              </span>
              <p className="text-sm font-bold text-[#0F172A]">
                Recording Complete ({formatTimer(recordingDuration)})
              </p>
              <p className="text-xs text-[#64748B] max-w-xs">
                Press {"\"Submit Speaking\""} below. Gemini will automatically transcribe and evaluate your audio response.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center space-y-1">
              <span className="p-3.5 bg-[#FFF5DC] text-[#F5B800] rounded-full">
                <Radio className="h-6 w-6" />
              </span>
              <p className="text-sm font-semibold text-[#64748B]">
                Press {"\"Start Audio Recording\""} to record your response.
              </p>
            </div>
          )}

          {/* Time duration indicator */}
          {(isAudioRecording || audioBlob) && (
            <div className="flex items-center gap-2 font-mono text-sm font-bold text-[#0F172A]">
              <span className="h-2 w-2 rounded-full bg-rose-600 animate-ping" />
              {formatTimer(recordingDuration)} / 2:00
            </div>
          )}

          {/* Recorder actions */}
          <div className="flex gap-3">
            {isAudioRecording ? (
              <button
                onClick={stopAudioRecording}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl text-xs font-bold shadow-md cursor-pointer transition-transform active:scale-97 select-none animate-pulse"
              >
                <Square className="h-4 w-4" />
                Stop Recording
              </button>
            ) : (
              <button
                onClick={startAudioRecording}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-xs font-bold shadow-md cursor-pointer transition-transform active:scale-97 select-none"
              >
                <Radio className="h-4 w-4" />
                {audioBlob ? "Record Again" : "Start Audio Recording"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* TEXT INPUT TEXTAREA (ONLY FOR TEXT-INPUT MODE) */}
      {mode === "text-input" && (
        <div className="space-y-4">
          <div className="relative">
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Type or paste your spoken response here..."
              className="w-full min-h-[180px] max-h-[350px] p-5 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl text-[#0F172A] bg-[#FAFAFC] text-base resize-y outline-none transition-all"
            />
            <div className="absolute right-4 bottom-4 text-[#64748B]">
              <FileText className="h-5 w-5" />
            </div>
          </div>

          {/* Words stats */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#64748B]">Words:</span>
              <span className={`text-sm font-bold ${getWordCountColor()}`}>
                {wordCount}
              </span>
              <span className="text-xs text-[#64748B]">/ {wordGoalMin}-{wordGoalMax} goal</span>
            </div>

            {wordCount > 0 && (
              <button
                onClick={handleClear}
                className="flex items-center gap-1 text-xs font-medium text-[#64748B] hover:text-rose-600 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>

          <div className="w-full bg-[#FAFAFC] border border-[#E7EAF0] h-2.5 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 rounded-full ${
                wordCount < wordGoalMin
                  ? "bg-amber-500"
                  : wordCount <= wordGoalMax
                  ? "bg-emerald-500"
                  : "bg-[#F5B800]"
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* SUBMIT ACTIONS FOOTER */}
      <div className="pt-4 border-t border-[#E7EAF0] flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={handleSubmit}
          disabled={
            isSubmitting ||
            (mode === "text-input" && transcript.trim().length < 10) ||
            (mode === "voice-recorder" && !audioBlob)
          }
          className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F5B800] hover:bg-[#E0B600] text-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#F5B800] rounded-2xl font-bold shadow-md transition-all hover-lift cursor-pointer hover:shadow"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Evaluating Speech...
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              Submit Speaking
            </>
          )}
        </button>

        {audioBlob && mode === "voice-recorder" && (
          <button
            onClick={handleClear}
            className="flex items-center justify-center gap-1.5 px-5 py-3 border border-[#E7EAF0] text-[#64748B] hover:bg-[#FAFAFC] rounded-2xl text-sm font-semibold cursor-pointer shadow-sm hover:shadow"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Recorder
          </button>
        )}
      </div>
    </div>
  );
}
