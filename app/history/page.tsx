import React from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import Evaluation from "@/models/Evaluation";
import HistoryClient from "./history-client";

export const metadata = {
  title: "History - TalkEval",
};

export default async function HistoryPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  await connectToDatabase();
  const userId = session.user.id;

  // Retrieve evaluations sorted by newest first
  const evaluationsRaw = await Evaluation.find({ userId }).sort({ createdAt: -1 });

  // Map to simple JSON serializable structure
  const evaluations = evaluationsRaw.map((doc) => ({
    id: doc._id.toString(),
    topic: doc.topic,
    transcript: doc.transcript,
    grammarScore: doc.grammarScore,
    vocabularyScore: doc.vocabularyScore,
    overallScore: doc.overallScore,
    createdAt: doc.createdAt.toISOString(),
  }));

  return (
    <HistoryClient initialEvaluations={evaluations} userName={session.user.name} />
  );
}
