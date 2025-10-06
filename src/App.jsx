import React, { useState } from "react";
import "./index.css";

const QUESTIONS = [
  { q: "What does Rialo emphasize building for?", correct: "Real-world apps", wrong: ["Only gaming dApps", "Static websites"] },
  { q: "Which phrase does Rialo use to describe itself?", correct: "Not a Layer One", wrong: ["Purely a payments chain", "A social media platform"] },
  { q: "Rialo aims to deliver what type of data natively on-chain?", correct: "Real-world asset pricing (real-time)", wrong: ["Only static off-chain files", "Purely user photos"] },
  { q: "Which capability does Rialo advertise as removing the need for?", correct: "Middleware stacks", wrong: ["Frontend frameworks", "Cloud hosting entirely"] },
  { q: "Which organization is publicly connected with building Rialo (raised initial funds)?", correct: "Subzero Labs / $20M initial raise reported", wrong: ["A video-game studio", "An e-commerce marketplace"] },
  { q: "Which feature name appears in the site’s code-like snippets for Rialo?", correct: 'bridge.init("native")', wrong: ['ui.launch("modern")', 'wallet.open("legacy")'] },
  { q: "What kind of scheduler mode is mentioned on the site?", correct: 'scheduler.activate("autonomous")', wrong: ['scheduler.enable("manual")', 'scheduler.stop("one-shot")'] },
  { q: "Which security handshake method is referenced on the site?", correct: "threshold_mpc", wrong: ["singlekey_rsa", "basic_cookie"] },
  { q: "Which encryption phrase is used in Rialo’s description?", correct: "identity_based", wrong: ["password_based", "mono_hash"] },
  { q: "What gas characteristic does Rialo advertise?", correct: "stable gas", wrong: ["unpredictable gas spikes", "zero latency gas only"] },
  { q: "Which of the following is listed as a built-in capability on Rialo?", correct: "Native cross-app data movement (connectivity)", wrong: ["Only single-app file storage", "Only private chat rooms"] },
  { q: "Rialo’s messaging about onboarding users highlights what approach?", correct: "Bring real users to builders; simple onboarding", wrong: ["Invite-only developer-only access forever", "Mandatory VPN for access"] },
  { q: "Which use-case category does Rialo explicitly promote?", correct: "Payments, weather, shipping — real-world triggers", wrong: ["Only NFT art galleries", "Only anonymous chats"] },
  { q: "What does Rialo claim about application speed?", correct: "Real world speed — no delays, real-time reactions", wrong: ["Best-effort batch updates (hourly)", "Offline-first only"] },
  { q: "Which phrase below matches Rialo’s privacy capability?", correct: "Apps can send encrypted messages directly to real people", wrong: ["All messages are public by default", "Privacy only via browser plugins"] },
  { q: "Which statement fits Rialo’s developer promise?", correct: "Build less, build more — full-stack primitives for faster shipping", wrong: ["Long manual integration with many vendors", "Requires building every layer from scratch"] },
  { q: "Which content category does Rialo explicitly list on their site?", correct: "Careers & Contributors", wrong: ["Only donation links", "Only memes"] },
  { q: "Which of these topics appears as a blog subject on Rialo’s site?", correct: "Real World Assets (RWAs) and making them real", wrong: ["Gardening tips for devs", "Movie reviews"] },
  { q: "Which benefit does Rialo claim for cross-chain/app data movement?", correct: "Smarter pricing, fairer swaps, real-time reactions", wrong: ["More manual reconciliation for trades", "Slower settlement times"] },
  { q: "What does Rialo recommend builders will get from the platform?", correct: "Everything needed built in — plug in & ship faster", wrong: ["Only low-level primitives with no tooling", "Only a backend-as-a-service for mobile apps"] },
];

export default function App() {
  const [step, setStep] = useState("start");
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const q = QUESTIONS[current];
  const options = shuffle([q.correct, ...q.wrong]);

  function shuffle(arr) {
    return arr.sort(() => 0.5 - Math.random());
  }

  const answer = (opt) => {
    if (opt === q.correct) setScore(score + 10);
    if (current + 1 < QUESTIONS.length) setCurrent(current + 1);
    else setStep("end");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] text-white p-4">
      {step === "start" && (
        <div className="text-center">
          <h1 className="text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-6">
            🔥 RIALO QUIZ GAME 🔥
          </h1>
          <p className="text-slate-300 mb-6 text-lg">Test your knowledge of Rialo! 🚀</p>
          <button
            onClick={() => setStep("play")}
            className="px-8 py-3 bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full text-lg font-semibold hover:scale-105 transition-all shadow-lg"
          >
            ▶ Start Quiz
          </button>
        </div>
      )}

      {step === "play" && (
        <div className="max-w-3xl w-full bg-white/10 rounded-xl shadow-xl p-6 text-center backdrop-blur-md border border-white/10">
          <h2 className="text-2xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400">
            Question {current + 1}/{QUESTIONS.length}
          </h2>
          <p className="text-xl mb-6">{q.q}</p>
          <div className="grid gap-4">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => answer(opt)}
                className="px-6 py-3 bg-gradient-to-r from-cyan-500/40 to-blue-700/40 hover:from-cyan-400 hover:to-blue-600 rounded-lg font-semibold border border-white/10 transition-all duration-300"
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="mt-6 text-cyan-300 text-sm">Score: {score}</div>
        </div>
      )}

      {step === "end" && (
        <div className="text-center">
          <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
            🎉 You Finished the Quiz!
          </h2>
          <p className="text-lg mb-6">Your Final Score: {score}</p>
          <button
            onClick={() => {
              setStep("start");
              setCurrent(0);
              setScore(0);
            }}
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full text-lg font-semibold hover:scale-105 transition-all shadow-lg"
          >
            🔄 Play Again
          </button>
        </div>
      )}
    </div>
  );
}
