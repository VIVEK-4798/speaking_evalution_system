"use client";

import React, { useState } from "react";
import Link from "next/link";
import { deleteEvaluation } from "@/app/actions/evaluation";
import { Eye, Trash2, Calendar, FileText, Search, BookOpen, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import DashboardShell from "@/components/DashboardShell";

interface HistoryClientProps {
  initialEvaluations: Array<{
    id: string;
    topic: string;
    transcript: string;
    grammarScore: number;
    vocabularyScore: number;
    overallScore: number;
    createdAt: string;
  }>;
  userName?: string | null;
}

export default function HistoryClient({ initialEvaluations, userName }: HistoryClientProps) {
  const [evaluations, setEvaluations] = useState(initialEvaluations);
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [targetDelete, setTargetDelete] = useState<{ id: string; topic: string } | null>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const openDeleteModal = (id: string, topic: string) => {
    setTargetDelete({ id, topic });
    setShowConfirmModal(true);
  };

  const closeDeleteModal = () => {
    setTargetDelete(null);
    setShowConfirmModal(false);
  };

  const handleDelete = async () => {
    if (!targetDelete) return;
    const { id } = targetDelete;

    setDeletingId(id);
    closeDeleteModal();

    try {
      const res = await deleteEvaluation(id);
      if (res.success) {
        setEvaluations((prev) => prev.filter((item) => item.id !== id));
        toast.success("Practice record deleted successfully.");
      } else {
        toast.error(res.error || "Failed to delete record.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredEvaluations = evaluations.filter((item) =>
    item.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getScoreBadgeColor = (val: number) => {
    if (val >= 80) return "bg-emerald-50 text-emerald-600 border-emerald-100";
    if (val >= 60) return "bg-blue-50 text-blue-600 border-blue-100";
    if (val >= 40) return "bg-[#FFF5DC] text-[#E0B600] border-[#F5B800]/25";
    return "bg-slate-50 text-slate-500 border-[#E7EAF0]";
  };

  return (
    <DashboardShell title="Practice History" userName={userName}>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
              Practice History
            </h1>
            <p className="text-sm text-[#64748B]">
              Review your past speaking scores, search transcripts, and monitor details.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2.5 border border-[#E7EAF0] focus:border-[#F5B800] focus:ring-1 focus:ring-[#F5B800] rounded-2xl bg-white text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none transition-all"
            />
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]">
              <Search className="h-4 w-4" />
            </div>
          </div>
        </div>

        {/* Evaluations List */}
        {filteredEvaluations.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredEvaluations.map((item) => {
              const wordCount = item.transcript.split(/\s+/).length;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-[#E7EAF0] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all hover-lift duration-250 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                >
                  {/* Info block */}
                  <div className="space-y-2 flex-1">
                    <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                      {item.topic}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatDate(item.createdAt)}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <FileText className="h-3.5 w-3.5" />
                        {wordCount} Words
                      </span>
                    </div>
                  </div>

                  {/* Score indicators */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="flex flex-col items-center">
                      <span className={`px-3 py-1 border text-sm font-extrabold rounded-full ${getScoreBadgeColor(item.overallScore)}`}>
                        {item.overallScore}%
                      </span>
                      <span className="text-[10px] font-bold text-[#64748B] mt-1.5 uppercase tracking-wider">
                        Overall
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className={`px-3 py-1 border text-sm font-extrabold rounded-full ${getScoreBadgeColor(item.grammarScore)}`}>
                        {item.grammarScore}%
                      </span>
                      <span className="text-[10px] font-bold text-[#64748B] mt-1.5 uppercase tracking-wider">
                        Grammar
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className={`px-3 py-1 border text-sm font-extrabold rounded-full ${getScoreBadgeColor(item.vocabularyScore)}`}>
                        {item.vocabularyScore}%
                      </span>
                      <span className="text-[10px] font-bold text-[#64748B] mt-1.5 uppercase tracking-wider">
                        Vocab
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-stretch md:self-auto justify-end border-t border-[#E7EAF0] pt-4 md:pt-0 md:border-0 shrink-0">
                    <Link
                      href={`/result/${item.id}`}
                      className="flex items-center justify-center p-2.5 bg-[#FAFAFC] hover:bg-[#FFF5DC] hover:text-[#F5B800] text-[#0F172A] rounded-xl border border-[#E7EAF0] transition-colors cursor-pointer"
                      title="View details"
                    >
                      <Eye className="h-4.5 w-4.5" />
                    </Link>

                    <button
                      onClick={() => openDeleteModal(item.id, item.topic)}
                      disabled={deletingId === item.id}
                      className="flex items-center justify-center p-2.5 bg-[#FAFAFC] hover:bg-rose-50 hover:text-rose-600 text-[#0F172A] rounded-xl border border-[#E7EAF0] transition-colors disabled:opacity-50 cursor-pointer"
                      title="Delete record"
                    >
                      {deletingId === item.id ? (
                        <svg className="animate-spin h-4.5 w-4.5 text-rose-500" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                      ) : (
                        <Trash2 className="h-4.5 w-4.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-[#E7EAF0] rounded-2xl p-12 text-center shadow-sm space-y-4">
            <BookOpen className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-[#0F172A]">
              {searchQuery ? "No matching evaluations" : "No evaluations yet"}
            </h3>
            <p className="text-sm text-[#64748B] max-w-sm mx-auto leading-relaxed">
              {searchQuery
                ? "We couldn't find any sessions matching your query. Try searching for different keywords."
                : "You haven't submitted any speaking evaluations yet. Start practice and get results."}
            </p>
            {!searchQuery && (
              <Link
                href="/speaking"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-sm font-bold shadow-sm transition-all hover-lift cursor-pointer"
              >
                Start Practice Room
              </Link>
            )}
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirmModal && targetDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm" onClick={closeDeleteModal} />

            <div className="relative bg-white border border-[#E7EAF0] w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-lg z-10 animate-scaleUp space-y-4">
              <div className="flex gap-3 text-rose-600">
                <AlertTriangle className="h-6 w-6 shrink-0" />
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F172A]">Delete Evaluation Record?</h3>
                  <p className="text-sm text-[#64748B] mt-1 leading-relaxed">
                    Are you sure you want to permanently delete this practice record? This action cannot be undone.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#FAFAFC] border border-[#E7EAF0] rounded-2xl">
                <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Topic</span>
                <p className="text-xs text-[#0F172A] font-bold line-clamp-2 mt-1">{targetDelete.topic}</p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={closeDeleteModal}
                  className="px-4 py-2 border border-[#E7EAF0] hover:bg-[#FAFAFC] text-[#64748B] rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  Delete Record
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </DashboardShell>
  );
}
