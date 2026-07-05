import Link from "next/link";
import { auth } from "@/auth";
import Navbar from "@/components/Navbar";
import { Mic, Award, History, BarChart3, CheckCircle, ArrowRight } from "lucide-react";

export const metadata = {
  title: "TalkEval - AI-Powered Speaking Evaluation System",
  description: "Improve your English speaking skills with real-time speech-to-text transcriptions and detailed AI evaluations powered by Google Gemini.",
};

export default async function Home() {
  const session = await auth();
  const isLoggedIn = !!session?.user;

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFC] text-[#0F172A] font-sans antialiased">
      {/* Dynamic Header */}
      <Navbar userName={session?.user?.name} />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* 1. Hero Section */}
        <section className="relative pt-20 pb-24 sm:pt-28 sm:pb-32 bg-white border-b border-[#E7EAF0]">
          {/* Subtle warm background elements */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5B80003_1px,transparent_1px),linear-gradient(to_bottom,#F5B80003_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFF5DC]/20 rounded-full blur-[140px] -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF5DC] text-[#F5B800] rounded-full text-xs font-bold uppercase tracking-wider">
              Powered by Google Gemini 2.5
            </span>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1] text-[#0F172A]">
              Master English Speaking with{" "}
              <span className="text-[#F5B800]">
                Instant AI Coaching
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-[#64748B] max-w-2xl mx-auto leading-relaxed">
              Practice IELTS, TOEFL, or everyday prompts. Speak your mind, review transcriptions, and receive instant grammar, vocabulary, and coherence evaluations.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <Link
                href={isLoggedIn ? "/dashboard" : "/signup"}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl text-base font-bold shadow-md hover:shadow-lg transition-all hover-lift cursor-pointer"
              >
                {isLoggedIn ? "Go to Dashboard" : "Start Practicing Free"}
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#features"
                className="w-full sm:w-auto flex items-center justify-center px-8 py-4 bg-white border border-[#E7EAF0] text-[#0F172A] hover:bg-[#FAFAFC] rounded-2xl text-base font-semibold shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
              >
                Explore Features
              </a>
            </div>
          </div>
        </section>

        {/* 2. Features Grid Section */}
        <section id="features" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Everything you need to speak fluently
            </h2>
            <p className="text-base text-[#64748B]">
              Detailed metric scores, structured grammar reviews, and smart audio evaluations delivered in seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white border border-[#E7EAF0] p-8 rounded-2xl shadow-sm hover:shadow-md transition-all hover-lift">
              <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl w-fit">
                <Mic className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A]">Local Voice Recording</h3>
              <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                Record your speaking responses locally with full offline security using browser recording standards.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white border border-[#E7EAF0] p-8 rounded-2xl shadow-sm hover:shadow-md transition-all hover-lift">
              <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl w-fit">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A]">AI Scoring Engine</h3>
              <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                Receive granular scores out of 100 for Grammar, Vocabulary, and overall coherence using Gemini models.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white border border-[#E7EAF0] p-8 rounded-2xl shadow-sm hover:shadow-md transition-all hover-lift">
              <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl w-fit">
                <History className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A]">Practice Log Logs</h3>
              <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                Log and browse your historic speakings. Filter through keywords, delete old records, and track details.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white border border-[#E7EAF0] p-8 rounded-2xl shadow-sm hover:shadow-md transition-all hover-lift">
              <div className="p-3 bg-[#FFF5DC] text-[#F5B800] rounded-2xl w-fit">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A]">Progress Tracker</h3>
              <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
                Review your speaking statistics, cumulative average scores, and improvement counts directly on the dashboard.
              </p>
            </div>
          </div>
        </section>

        {/* 3. How It Works Section */}
        <section id="how-it-works" className="py-20 sm:py-28 bg-white border-t border-b border-[#E7EAF0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Start practice in four simple steps
              </h2>
              <p className="text-base text-[#64748B]">
                Learn how TalkEval converts your voice recordings into actionable feedback.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Select a Topic", desc: "Roll a random IELTS topic or pick from standard speaking cue cards." },
                { step: "02", title: "Record Your Speech", desc: "Record up to 2 minutes of speech locally, or type your response manually." },
                { step: "03", title: "AI Speech Processing", desc: "Our system sends the raw audio to Gemini's multi-modal STT compiler." },
                { step: "04", title: "Review Evaluation", desc: "Check score ring widgets and correct structures using grammar highlight boxes." },
              ].map((item, idx) => (
                <div key={idx} className="relative p-6 bg-[#FAFAFC] border border-[#E7EAF0] rounded-2xl">
                  <span className="absolute top-4 right-4 text-2xl font-black text-[#F5B800]/20 select-none">
                    {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0F172A] pr-8">{item.title}</h3>
                  <p className="mt-2 text-xs text-[#64748B] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Benefits Section */}
        <section id="benefits" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Why practice on TalkEval?
            </h2>
            <p className="text-base text-[#64748B]">
              Standardize your practice routine and improve your scores with detailed evaluations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Benefit card 1 */}
            <div className="bg-white border border-[#E7EAF0] p-8 rounded-2xl shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-[#0F172A]">Real IELTS Standards</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                All topics and prompt structures closely model the official IELTS Cue Card speaking specifications.
              </p>
              <ul className="space-y-2 pt-2">
                {["Cue-cards templates", "Timed 2min limits", "Evaluated suggestions"].map((li, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-[#64748B]">
                    <CheckCircle className="h-4 w-4 text-[#F5B800]" />
                    {li}
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefit card 2 */}
            <div className="bg-white border border-[#E7EAF0] p-8 rounded-2xl shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-[#0F172A]">Actionable Corrections</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                We go beyond standard overall grades. You get detailed, specific sentences to fix your mistakes.
              </p>
              <ul className="space-y-2 pt-2">
                {["Structured grammar score", "Vocabulary improvements", "Spelling corrections"].map((li, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-[#64748B]">
                    <CheckCircle className="h-4 w-4 text-[#F5B800]" />
                    {li}
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefit card 3 */}
            <div className="bg-white border border-[#E7EAF0] p-8 rounded-2xl shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-[#0F172A]">Unbeatable Cost</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                Save hundreds of dollars on speaking tutors and training centers. Learn independently, anywhere, anytime.
              </p>
              <ul className="space-y-2 pt-2">
                {["100% Free mock access", "Self-paced study log", "Instant AI response"].map((li, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-[#64748B]">
                    <CheckCircle className="h-4 w-4 text-[#F5B800]" />
                    {li}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. CTA Section */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFF5DC] border border-[#F5B800]/25 rounded-2xl px-6 py-12 sm:p-16 text-center space-y-6 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#F5B800]/10 rounded-full blur-2xl" />
            <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
              Ready to elevate your English speaking?
            </h2>
            <p className="text-sm text-[#64748B] max-w-xl mx-auto leading-relaxed">
              Create a free account today, roll your first IELTS topic, and get detailed grammatical feedback in seconds.
            </p>
            <div className="pt-2">
              <Link
                href={isLoggedIn ? "/dashboard" : "/signup"}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F5B800] hover:bg-[#E0B600] text-white rounded-2xl font-bold shadow-md hover:shadow-lg transition-all hover-lift cursor-pointer"
              >
                {isLoggedIn ? "Go to Dashboard" : "Register Free Account"}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Footer */}
      <footer className="bg-white border-t border-[#E7EAF0] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="p-1 bg-[#FFF5DC] text-[#F5B800] rounded-lg">
              <Mic className="h-4 w-4" />
            </div>
            <span className="font-bold text-sm tracking-tight text-[#0F172A]">TalkEval</span>
          </div>
          <p className="text-xs text-[#64748B]">
            &copy; {new Date().getFullYear()} TalkEval Speaking System. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
