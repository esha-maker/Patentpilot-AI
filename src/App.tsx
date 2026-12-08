
**File 2: src/App.tsx** - Ye main file hai

```tsx
import { useState } from "react";

export default function App() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generatePatent = () => {
    setLoading(true);
    // Demo AI Logic - Later connect Claude API here
    setTimeout(() => {
      setResult({
        title: `AI-Powered System for ${idea}`,
        abstract: `A novel system for ${idea} that improves efficiency, reduces cost, and provides automated patent-ready documentation using AI.`,
        claims: [
          `A system comprising a processor configured to process ${idea}.`,
          `The system of claim 1, further comprising an AI module to generate patent drafts.`,
          `A method for operating the system to optimize ${idea} performance.`
        ]
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="p-6 border-b flex justify-between">
        <h1 className="text-2xl font-bold text-blue-700">PatentPilot AI</h1>
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">AI Patent Drafting</span>
      </header>

      <div className="grid md:grid-cols-2 gap-6 p-6 max-w-6xl mx-auto">
        <div>
          <h2 className="font-semibold mb-2">Your Invention Idea</h2>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="e.g. Water cleaning device using solar..."
            className="w-full h-40 border rounded-lg p-4"
          />
          <button
            onClick={generatePatent}
            className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
          >
            {loading ? "Generating..." : "Generate Patent Draft"}
          </button>
        </div>

        <div className="bg-slate-50 border rounded-lg p-5">
          <h2 className="font-semibold mb-3">AI Generated Patent</h2>
          {!result && <p className="text-slate-500">Type idea and click Generate...</p>}
          {result && (
            <div>
              <h3 className="font-bold">{result.title}</h3>
              <p className="mt-2 text-sm">{result.abstract}</p>
              <h4 className="font-semibold mt-4">Claims:</h4>
              <ul className="list-disc ml-5 text-sm mt-1">
                {result.claims.map((c: string, i: number) => <li key={i}>{c}</li>)}
              </ul>
              <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Save Patent</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
