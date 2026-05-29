"use client";

import { useState } from "react";

export default function Home() {
  const [habit, setHabit] = useState("");

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white px-6 py-10">
      <div className="w-full max-w-3xl rounded-[2rem] bg-slate-900/90 border border-white/10 p-10 shadow-[0_20px_60px_rgba(15,23,42,0.65)]">
        <h1 className="text-5xl font-bold mb-4">Habit Tracker</h1>
        <p className="text-xl text-gray-300 mb-8">
          Build better habits, one day at a time.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <section className="rounded-[1.5rem] bg-slate-800/80 p-6 border border-white/10">
            <h2 className="text-2xl font-semibold mb-2">Daily Goals</h2>
            <p className="text-gray-400">Track your progress on morning routines, workouts, and focused work sessions.</p>
          </section>

          <section className="rounded-[1.5rem] bg-slate-800/80 p-6 border border-white/10">
            <h2 className="text-2xl font-semibold mb-2">Streaks</h2>
            <p className="text-gray-400">Keep your streaks alive and stay motivated with visual progress indicators.</p>
          </section>
        </div>

        <div className="mt-8 flex gap-3">
          <input
            type="text"
            placeholder="Enter a habit..."
            value={habit}
            onChange={(e) => setHabit(e.target.value)}
            className="flex-1 rounded-full bg-white px-6 py-4 text-lg font-semibold text-black placeholder:text-gray-500"
          />

          <button className="rounded-full bg-blue-500 px-6 py-4 font-semibold text-white hover:bg-blue-600">
            Add
          </button>
        </div>
      </div>
    </main>
  );
}