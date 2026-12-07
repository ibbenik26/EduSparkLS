import React from 'react';
import { BookOpen, CheckCircle, Award, ArrowRight, Sparkles } from 'lucide-react';

export function LandingPage({ onGoLogin, onGoRegister }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Simple Top Bar */}
      <header className="max-w-5xl w-full mx-auto px-5 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <img src="/icon.svg" alt="Edusparkls" className="w-8 h-8 rounded-lg" />
          <span className="font-black text-lg tracking-tight text-slate-900">
            Edusparkls
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onGoLogin}
            className="text-sm font-bold text-slate-600 hover:text-slate-900 px-3 py-2 transition"
          >
            Sign In
          </button>
          <button
            onClick={onGoRegister}
            className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-4 py-2 rounded-xl transition"
          >
            Create Account
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-5 py-12 sm:py-20 space-y-16">
        {/* Hero */}
        <section className="max-w-2xl space-y-6">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Grades 7 – 10 • Maldivian & Cambridge Curriculum
          </p>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Practice past papers, read books, and earn rewards as you study.
          </h1>

          <p className="text-base text-slate-600 leading-relaxed">
            Built for Maldivian students and teachers. Revise Dhivehi, Islam, Quran, and O-Level subjects with instant feedback, track your reading hours, and trade Edu Coins for real rewards.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onGoRegister}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition flex items-center space-x-2 shadow-xs"
            >
              <span>Start Practicing</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onGoLogin}
              className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold px-6 py-3.5 rounded-xl text-sm transition"
            >
              I already have an account
            </button>
          </div>
        </section>

        {/* Three Core Features — Clean & Uncluttered */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-base text-slate-900">
              Topic Quizzes & Past Papers
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Test yourself in Practice Mode or take 5-heart timed challenges with diagrams and clear explanations.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-base text-slate-900">
              School & Digital Library
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Read on your device or redeem librarian codes from physical library books to earn 50 Edu Coins per hour.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-base text-slate-900">
              Dhivehi & English Ready
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Proper Faruma right-to-left typography for Dhivehi, Islam, and Quran alongside Cambridge science subjects.
            </p>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="max-w-5xl w-full mx-auto px-5 py-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} Edusparkls</span>
        <span>Made for Maldivian students, teachers & families</span>
      </footer>
    </div>
  );
}