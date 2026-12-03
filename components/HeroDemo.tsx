"use client";

import { useEffect, useRef, useState } from "react";
import BotMark, { type BotShape } from "./BotMark";

const teammates: { name: string; color: string; shape: BotShape; note: string }[] = [
  { name: "Sales", color: "#54b9a6", shape: "round", note: "Renewal drafts are ready" },
  { name: "Research", color: "#885cf5", shape: "tilted", note: "Reviewing the latest reports" },
  { name: "Support", color: "#eb4699", shape: "clover", note: "Two requests need a review" },
];

const messages = [
  { role: "You", text: "Pull the Q4 numbers for the renewal review." },
  { role: "Sales Relay", text: "Revenue is up 12%. I flagged two renewals and drafted outreach for both." },
  { role: "You", text: "Queue those drafts for review." },
  { role: "Sales Relay", text: "Both drafts are ready in your review queue." },
];

export default function HeroDemo() {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setFrame((current) => (current + 1) % messages.length),
      [1500, 2200, 1200, 4200][frame],
    );
    return () => clearTimeout(timer);
  }, [frame, playing]);

  useEffect(() => {
    const element = transcript.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [frame]);

  return (
    <section className="panel workspace" id="demo" data-animations-paused={!playing} aria-label="Scripted workspace demo">
      <div className="workspace-bar">
        <span className="cluster"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span className="mono">Sales workspace</span></span>
        <button className="button small" type="button" onClick={() => setPlaying(!playing)}>
          {playing ? "Pause demo" : "Play demo"}
        </button>
      </div>
      <div className="workspace-grid">
        <aside className="workspace-aside">
          <div className="teammate-favorites">
            {teammates.map(({ name, color, shape }) => (
              <div className="teammate-favorite" key={name}>
                <BotMark color={color} shape={shape} /><span>{name}</span>
              </div>
            ))}
          </div>
          <div className="teammate-list">
            {teammates.map(({ name, color, shape, note }) => (
              <div className="teammate-detail" key={name}>
                <BotMark color={color} shape={shape} />
                <div><strong>{name} Bot</strong><span>{note}</span></div>
              </div>
            ))}
          </div>
        </aside>
        <div className="transcript" ref={transcript}>
          {messages.slice(0, frame + 1).map(({ role, text }) => (
            <div key={text} className={`bubble enter ${role === "You" ? "outgoing" : ""}`}>
              <strong>{role}</strong>
              {text}
            </div>
          ))}
          {playing && frame % 2 === 0 && <span className="typing" aria-label="Sales Relay is typing"><i /><i /><i /></span>}
        </div>
      </div>
      <div className="workspace-bar composer">Message your teammates…</div>
    </section>
  );
}
