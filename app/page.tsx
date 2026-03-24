"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("study");
  const [result, setResult] = useState<string[]>([]);

  const generatePrompt = async () => {
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input, category }),
      });

      const data = await res.json();

      setResult([data.result]);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">AI Prompt Generator 🚀</h1>

      {/* Input */}
      <textarea
        placeholder="Apna topic likho..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full h-32 mt-5 p-2 border rounded"
      />

      {/* Category Buttons */}
      <div className="mt-5 flex gap-3">
        <button
          onClick={() => setCategory("study")}
          className={
            "border px-4 py-2 " +
            (category === "study" ? "bg-black text-white" : "")
          }
        >
          Study
        </button>

        <button
          onClick={() => setCategory("coding")}
          className={
            "border px-4 py-2 " +
            (category === "coding" ? "bg-black text-white" : "")
          }
        >
          Coding
        </button>

        <button
          onClick={() => setCategory("content")}
          className={
            "border px-4 py-2 " +
            (category === "content" ? "bg-black text-white" : "")
          }
        >
          Content
        </button>
      </div>

      {/* Generate Button */}
      <button
        onClick={generatePrompt}
        className="mt-5 bg-black text-white px-5 py-2 rounded"
      >
        Generate 🚀
      </button>

      {/* RESULT SECTION */}
      {result.length > 0 && (
        <div className="mt-5 space-y-3">
          
          {/* Copy All */}
          <button
            onClick={() =>
              navigator.clipboard.writeText(result.join("\n\n"))
            }
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Copy All
          </button>

          <h2 className="font-bold">Generated Prompts:</h2>

          {result.map((prompt, index) => (
            <div key={index} className="p-3 border rounded bg-gray-100">
              <p>{prompt}</p>

              <button
                onClick={() => navigator.clipboard.writeText(prompt)}
                className="mt-2 text-sm bg-black text-white px-3 py-1 rounded"
              >
                Copy
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}