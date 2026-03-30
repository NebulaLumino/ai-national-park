"use client";
import { useState } from "react";

export default function NationalParkPage() {
  const [park, setPark] = useState("");
  const [dates, setDates] = useState("");
  const [activities, setActivities] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a national park expert and wilderness trip planner. Generate a comprehensive trip plan for:

- Park Name: ${park}
- Planned Dates: ${dates}
- Activities Interest: ${activities}

Provide a comprehensive trip planning guide covering:
1. Park Overview — Size, location, ecosystems, what makes ${park} unique, why visit now
2. Permit Requirements — Which activities require permits (backcountry camping, specific trails, overnight hikes), how far in advance to book, lotteries
3. Campground Guide — All campgrounds (frontcountry and backcountry), locations, amenities, reservation systems, first-come sites
4. Trail Recommendations — Best hikes by difficulty (easy, moderate, hard), with distance, elevation gain, highlights, and estimated time
5. Best Viewpoints & Scenic Stops — Must-see overlooks, photography spots, sunrise/sunset locations
6. Seasonal Guide — What to expect in the planned season, road closures, snow levels, wildlife activity, trail conditions
7. Wildlife Safety — Animals in the park, food storage requirements, safety protocols for bears/moose/mountain lions
8. Gear Checklist — Essential gear for the season and activities, what's available to rent vs must bring
9. Entry Fees & Park Passes — Daily entry fee, America the Beautiful pass, special permit costs
10. Alternative Parks Nearby — If ${park} is fully booked or has closures, suggest similar nearby parks

Format as clear markdown with specific trail names, distances, elevation, and reservation links/info.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(105, 70%, 40%)" }}>
            National Park Trip Planner
          </h1>
          <p className="text-gray-400">Plan your national park adventure with permits, trails, campgrounds, and tips</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">National Park Name</label>
              <input value={park} onChange={e => setPark(e.target.value)} required placeholder="e.g. Yosemite, Zion, Banff" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Planned Dates</label>
              <input value={dates} onChange={e => setDates(e.target.value)} placeholder="e.g. June 15-22, Summer 2026" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition" />
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1">Activities You're Planning</label>
            <input value={activities} onChange={e => setActivities(e.target.value)} required placeholder="e.g. Day hiking, backcountry camping, wildlife watching, photography" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(105, 70%, 40%)" }}>
            {loading ? "Planning Your Trip..." : "Generate Trip Plan"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(105, 70%, 40%)" }}>Your National Park Plan</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
