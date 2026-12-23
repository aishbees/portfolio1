"use client";
import { useState } from "react";

export default function Garden() {
  const [stage, setStage] = useState(0);
  const steps = [
    [
      "Ready to grow?",
      "Choose a short session. Your garden stays with you.",
      "Start 10 minutes",
    ],
    ["10:00", "Imagine your study session gets interrupted.", "Pause session"],
    [
      "Welcome back",
      "Your progress is safe. Pick up where you left off or start again.",
      "Resume session",
    ],
    [
      "Back in focus",
      "Imagine finishing the rest of your session.",
      "Finish session",
    ],
    ["A new leaf!", "You came back. That counts.", "Try again"],
  ];
  const [title, detail, action] = steps[stage];
  return (
    <div className="demo text-center">
      <p className="label">New interaction sketch · Simulated time</p>
      <div className="mx-auto max-w-xs rounded-[2rem] bg-white px-6 py-9 mt-5">
        <svg className="mx-auto w-32" viewBox="0 0 120 100" aria-hidden>
          <path
            d="M60 88Q50 52 64 27"
            stroke="#225c3b"
            strokeWidth="4"
            fill="none"
          />
          <path fill="#628c52" d="M57 65Q13 66 14 28Q53 28 57 65" />
          <path fill="#9abb69" d="M58 50Q58 9 105 9Q103 47 58 50" />
          {stage === 4 && (
            <path fill="#387653" d="M57 77Q72 48 101 57Q88 89 57 77" />
          )}
          <path d="M28 88H92" stroke="#225c3b" strokeWidth="3" />
        </svg>
        <div aria-live="polite">
          <h3>{title}</h3>
          <p className="text-base">{detail}</p>
        </div>
        <button
          className="pill solid"
          onClick={() => setStage((stage + 1) % steps.length)}
        >
          {action}
        </button>
        {stage === 2 && (
          <button
            className="block mx-auto mt-3 underline"
            onClick={() => setStage(0)}
          >
            Start over
          </button>
        )}
      </div>
    </div>
  );
}
