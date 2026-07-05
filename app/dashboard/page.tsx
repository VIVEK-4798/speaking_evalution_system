import React from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import Evaluation from "@/models/Evaluation";
import ScoreRing from "@/components/ScoreRing";
import DashboardShell from "@/components/DashboardShell";
import { History, Award, Calendar, ArrowRight, BookOpen, Clock, Play } from "lucide-react";

export const metadata = {
  title: "Dashboard - TalkEval",
};

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  await connectToDatabase();
  const userId = session.user.id;

  // Retrieve evaluations sorted by newest first
  const evaluations = await Evaluation.find({ userId }).sort({ createdAt: -1 });

  const totalEvaluations = evaluations.length;
  const averageScore =
    totalEvaluations > 0
      ? Math.round(evaluations.reduce((sum, item) => sum + item.overallScore, 0) / totalEvaluations)
      : 0;

  const latestEvaluation = evaluations[0] || null;

  // Format date helper
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <DashboardShell title="Dashboard" userName={session.user.name}>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8">
        
        {/* Welcome Section */}
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Welcome back, {session.user.name || "Student"}!
          </h1>
          <p className="text-sm sm:text-base text-[#64748B]">
            Track your progress, roll a cue card topic, and elevate your spoken English.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Total Practice Sessions */}
          <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                Total Practice Sessions
              </span>
              <h3 className="text-3xl font-extrabold text-[#0F172A]">
                {totalEvaluations}
              </h3>
            </div>
            <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl">
              <History className="h-6 w-6" />
            </div>
          </div>

          {/* Card 2: Average Score */}
          <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                Average Overall Score
              </span>
              <h3 className="text-3xl font-extrabold text-[#0F172A]">
                {averageScore}%
              </h3>
            </div>
            <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl">
              <Award className="h-6 w-6" />
            </div>
          </div>

          {/* Card 3: Last Practice Date */}
          <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                Last Practiced
              </span>
              <h3 className="text-lg font-bold text-[#0F172A]">
                {latestEvaluation ? formatDate(latestEvaluation.createdAt) : "No sessions yet"}
              </h3>
            </div>
            <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl">
              <Calendar className="h-6 w-6" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Area: Practice CTA & Latest session */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Quick Practice Banner */}
            <div className="bg-[#FFF5DC] border border-[#F5B800]/20 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-6 relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-[#F5B800]/5 rounded-full blur-xl pointer-events-none" />
              <div className="space-y-2 max-w-md">
                <h2 className="text-xl font-extrabold text-[#0F172A]">Ready to practice speaking?</h2>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  Choose a cue-card topic, record a standard voice response, and receive instant grammar ratings.
                </p>
              </div>
              <Link
                href="/speaking"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-sm font-bold shadow-sm hover:shadow transition-all hover-lift shrink-0 cursor-pointer"
              >
                Start Practice Room
                <Play className="h-4 w-4 fill-current" />
              </Link>
            </div>

            {/* Latest Evaluation */}
            <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-bold text-[#0F172A] flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#F5B800]" />
                Latest Speaking Practice
              </h2>

              {latestEvaluation ? (
                <div className="space-y-6">
                  {/* Topic sub-card */}
                  <div className="p-4 bg-[#FAFAFC] border border-[#E7EAF0] rounded-2xl">
                    <span className="text-xs font-bold text-[#F5B800] uppercase tracking-wider block">
                      Topic Cue Card
                    </span>
                    <h3 className="text-base font-bold text-[#0F172A] mt-1 leading-snug">
                      {latestEvaluation.topic}
                    </h3>
                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-[#64748B]">
                      <Clock className="h-3.5 w-3.5" />
                      Practiced on {formatDate(latestEvaluation.createdAt)}
                    </div>
                  </div>

                  {/* Score rings */}
                  <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-2 border-b border-[#E7EAF0] pb-6">
                    <ScoreRing score={latestEvaluation.overallScore} label="Overall Score" size="sm" />
                    <ScoreRing score={latestEvaluation.grammarScore} label="Grammar" size="sm" />
                    <ScoreRing score={latestEvaluation.vocabularyScore} label="Vocabulary" size="sm" />
                  </div>

                  {/* Stats and action footer */}
                  <div className="flex justify-between items-center text-sm">
                    <p className="text-[#64748B]">
                      Words Spoken: <span className="font-bold text-[#0F172A]">{latestEvaluation.transcript.split(/\s+/).length}</span>
                    </p>
                    <Link
                      href={`/result/${latestEvaluation._id}`}
                      className="flex items-center gap-1.5 font-bold text-[#F5B800] hover:text-[#E0B600] transition-colors"
                    >
                      View Full Analysis
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <p className="text-[#64748B] text-sm">
                    No speaking evaluations found. Record your first speaking session to get evaluated.
                  </p>
                  <Link
                    href="/speaking"
                    className="inline-flex items-center gap-1 text-sm font-bold text-[#F5B800] hover:text-[#E0B600]"
                  >
                    Start speaking now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Area: Tips & Quick Actions */}
          <div className="space-y-6">
            
            {/* Quick Links Card */}
            <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Quick Navigation</h2>
              <div className="space-y-2">
                <Link
                  href="/speaking"
                  className="flex items-center justify-between p-3.5 hover:bg-[#FAFAFC] rounded-2xl transition-all border border-transparent hover:border-[#E7EAF0]"
                >
                  <span className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A]">Practice Room</span>
                  <ArrowRight className="h-4 w-4 text-[#64748B]" />
                </Link>
                <Link
                  href="/history"
                  className="flex items-center justify-between p-3.5 hover:bg-[#FAFAFC] rounded-2xl transition-all border border-transparent hover:border-[#E7EAF0]"
                >
                  <span className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A]">History Records</span>
                  <ArrowRight className="h-4 w-4 text-[#64748B]" />
                </Link>
                <Link
                  href="/profile"
                  className="flex items-center justify-between p-3.5 hover:bg-[#FAFAFC] rounded-2xl transition-all border border-transparent hover:border-[#E7EAF0]"
                >
                  <span className="text-sm font-semibold text-[#64748B] hover:text-[#0F172A]">Profile & Settings</span>
                  <ArrowRight className="h-4 w-4 text-[#64748B]" />
                </Link>
              </div>
            </div>

            {/* Speaking Tips Card */}
            <div className="bg-white border border-[#E7EAF0] rounded-2xl p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#0F172A]">Speaking Tips</h2>
              <ul className="space-y-4 text-sm text-[#64748B]">
                <li className="flex items-start gap-2.5">
                  <span className="p-1 bg-[#FFF5DC] text-[#F5B800] rounded-xl text-xs font-bold shrink-0">1</span>
                  <span><strong>Speak naturally:</strong> Pace yourself at 120-150 words per minute to preserve clarity and voice modulation.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-1 bg-[#FFF5DC] text-[#F5B800] rounded-xl text-xs font-bold shrink-0">2</span>
                  <span><strong>Structure thoughts:</strong> Introduce your point, support it with 1-2 examples, and conclude.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-1 bg-[#FFF5DC] text-[#F5B800] rounded-xl text-xs font-bold shrink-0">3</span>
                  <span><strong>Lexical Resource:</strong> Replace simple words (like {"\"very good\""}) with richer alternatives (like {"\"outstanding\""}).</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </DashboardShell>
  );
}
