"use client";
import { useState } from "react";

const DEPTH_LEVELS = ["Casual (General Public)", "Expert (Specialized Knowledge)", "Academic (Scholarly)"];
const VISIT_ORDERS = ["Before visiting (preparation)", "After visiting (deeper understanding)"];

export default function Home() {
  const [siteName, setSiteName] = useState("");
  const [depthLevel, setDepthLevel] = useState(DEPTH_LEVELS[0]);
  const [visitOrder, setVisitOrder] = useState(VISIT_ORDERS[0]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteName.trim()) return;
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ siteName, depthLevel, visitOrder }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate");
      setResult(data.result || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3 text-violet-400">🏛️ Historical Site Context</h1>
          <p className="text-gray-400 text-lg">Understand history before you visit</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Historical Site / Monument</label>
            <input
              type="text"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              placeholder="e.g. Angkor Wat, Colosseum, Great Wall, Taj Mahal"
              className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Depth Level</label>
              <select
                value={depthLevel}
                onChange={(e) => setDepthLevel(e.target.value)}
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition appearance-none"
              >
                {DEPTH_LEVELS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Visit Order</label>
              <select
                value={visitOrder}
                onChange={(e) => setVisitOrder(e.target.value)}
                className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition appearance-none"
              >
                {VISIT_ORDERS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⚙️</span>
                Building historical context...
              </>
            ) : (
              "📜 Generate Historical Context"
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 bg-gray-800/60 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
            <h2 className="text-xl font-semibold text-violet-400 mb-4">Historical Context</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
