"use strict";

"use server";

import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import Evaluation from "@/models/Evaluation";
import { evaluateSpeech } from "@/lib/gemini";
import { revalidatePath } from "next/cache";

export async function submitEvaluation(
  topic: string,
  transcript: string,
  audioBase64?: string,
  mimeType?: string
) {
  const session = await auth();
  if (!session?.user?.id) {
    return {
      success: false,
      error: "You must be logged in to submit evaluations.",
    };
  }

  const hasAudio = !!audioBase64;
  const hasTranscript = !!transcript && transcript.trim().length >= 5;

  if (!topic || (!hasAudio && !hasTranscript)) {
    return {
      success: false,
      error: "A valid speaking topic and either a voice recording or a transcript are required.",
    };
  }

  try {
    await connectToDatabase();

    // Call Gemini API for evaluation (handling audio base64 if present)
    const evaluation = await evaluateSpeech(topic, transcript, audioBase64, mimeType);

    const finalTranscript = evaluation.transcript || transcript;

    if (!finalTranscript || finalTranscript.trim().length < 5) {
      return {
        success: false,
        error: "AI was unable to transcribe the audio. Please speak clearly and try again.",
      };
    }

    // Save to Database
    const newEvaluation = new Evaluation({
      userId: session.user.id,
      topic,
      transcript: finalTranscript,
      grammarScore: evaluation.grammarScore,
      vocabularyScore: evaluation.vocabularyScore,
      overallScore: evaluation.overallScore,
      suggestions: evaluation.suggestions,
    });

    const saved = await newEvaluation.save();

    revalidatePath("/dashboard");
    revalidatePath("/history");

    return {
      success: true,
      evaluationId: saved._id.toString(),
    };
  } catch (error) {
    console.error("submitEvaluation action error:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to process speaking evaluation. Please try again.";
    return {
      success: false,
      error: errorMessage,
    };
  }
}

export async function deleteEvaluation(id: string) {
  const session = await auth();
  if (!session?.user?.id) {
    return {
      success: false,
      error: "You must be logged in to delete evaluations.",
    };
  }

  try {
    await connectToDatabase();

    // Delete evaluation, ensuring it belongs to the logged-in user
    const deleted = await Evaluation.findOneAndDelete({
      _id: id,
      userId: session.user.id,
    });

    if (!deleted) {
      return {
        success: false,
        error: "Evaluation not found or you are not authorized to delete it.",
      };
    }

    revalidatePath("/dashboard");
    revalidatePath("/history");

    return {
      success: true,
      message: "Evaluation deleted successfully.",
    };
  } catch (error) {
    console.error("deleteEvaluation action error:", error);
    return {
      success: false,
      error: "Failed to delete evaluation. Please try again.",
    };
  }
}
