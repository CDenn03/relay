"use client";

import { useEffect, useState } from "react";
import BotMark from "./BotMark";
import Reveal from "./Reveal";

const features = [
  { title: "Get ahead of renewals", description: "Surface upcoming accounts and prepare drafts before the review.", color: "#d5f881", kind: "Renewal queue", steps: ["Four accounts due next month", "Account usage reviewed", "Four drafts ready"] },
  { title: "Work across your tools", description: "Give a teammate access to an approved workspace.", color: "#a9bcff", kind: "Support workspace", steps: ["Waiting for workspace access", "Support queue opened", "Urgent tickets grouped"] },
  { title: "Teach a workflow", description: "Walk through a task once and review the steps it captures.", color: "#78d9c2", kind: "Workflow recording", steps: ["Choose the reporting period", "Export the results", "Save the workflow"] },
  { title: "Follow through after meetings", description: "Turn decisions into action items with owners and due dates.", color: "#f7a4be", kind: "Planning call", steps: ["Meeting complete", "Three actions captured", "Owners assigned"] },
  { title: "Hand work to a teammate", description: "Keep the request and its context together through each handoff.", color: "#ffae92", kind: "# invoice-review", steps: ["Invoice received", "Purchase order checked", "Exception sent for review"] },
  { title: "Remember team preferences", description: "Use saved context to suggest a useful default next time.", color: "#bfa5f5", kind: "Account memory", steps: ["Acme signs annual contracts", "Preference saved", "Annual renewal suggested"] },
];

function FeatureCard({ feature, index, playing }: { feature: (typeof features)[number]; index: number; playing: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStep((value) => (value + 1) % 3), index === 1 ? 3400 : 2400);
    return () => window.clearInterval(timer);
  }, [playing, index]);

  return (
    <article className="panel feature-card">
      <h3>{feature.title}</h3>
      <p>{feature.description}</p>
      <div className={`feature-stage stage-${index}`}>
        {index === 0 && <div className="demo-window">
          <p className="demo-message"><BotMark color={feature.color} /> Morning! I reviewed the upcoming renewals and prepared the proposals.</p>
          <header>Accounts</header>
          {["Acme", "Northstar", "Studio", "Orbit"].map((name, i) => <div className="account-row" key={name}><span className={i <= step ? "checked" : ""}>{i <= step ? "✓" : "·"}</span>{name}<span className="skeleton" /></div>)}
        </div>}
        {index === 1 && <div className="demo-window">
          <header>Computer <span className="status">{step === 0 ? "You’re in control" : "Working"}</span></header>
          <div className="browser-bar"><i /><i /><i /><span>support.example</span></div>
          <div key={step} className="enter browser-content">
            {step === 0 ? <><strong>Sign in to your workspace</strong><div className="fake-input">Work email</div><div className="fake-input">Password</div><span className="fake-submit">Continue</span></> : step === 1 ? <><strong>All unsolved tickets</strong>{["Account access", "Billing question", "Reset password", "Update subscription"].map(text => <div className="ticket" key={text}>○ {text}</div>)}</> : <><strong>Can’t sign in after reset</strong><p>I reset my password but still can’t access my account.</p><span className="fake-submit">Draft reply ready</span></>}
          </div>
        </div>}
        {index === 2 && <div className={`demo-window recording-${step > 0}`}>
          <header>Weekly reporting <span className="status">{step === 0 ? "Teach a task" : "● 0:07"}</span></header>
          <div className="chart-label"><strong>Signups</strong><span>{step === 0 ? "Last 7 days" : "Last 30 days"} · Export</span></div>
          <div className="demo-chart">{[38, 52, 44, 61, 49, 72, 58].map((height, i) => <span key={i} style={{height: `${height + (step > 0 ? 14 : 0)}%`}} />)}</div>
        </div>}
        {index === 3 && <div className="meeting-grid">{["Sam", "Priya", "Marcus", "Jordan", "Theo", "Launch Bot"].map((name, i) => <div key={name} style={{background: ["#705484", "#386655", "#8b634c", "#456276", "#755565", "#343b44"][i]}}>{i === 5 ? <BotMark color="#eee" /> : <strong>{name[0]}</strong>}<span>{name}</span></div>)}</div>}
        {index === 4 && <div className="demo-window channel"><header># invoices</header>{[
          ["Invoice Bot", "Three new invoices arrived. @AP Bot, can you check them against the POs?"],
          ["AP Bot", "Two match. I flagged the third for @alex."],
          ["Alex", "Thanks, I’ll take a look."],
        ].slice(0, step + 1).map(([name, text]) => <div className="channel-message enter" key={name}><BotMark color={feature.color} /><div><strong>{name}</strong><p>{text}</p></div></div>)}</div>}
        {index === 5 && <div className="memory-demo">
          <p className="memory-bubble">FYI, Acme only signs annual.</p>
          <div key={step} className="enter"><p className="memory-status"><BotMark color={feature.color} />{step === 0 ? "Thinking…" : "✓ Saved to memory"}</p>
          {step === 2 && <div className="demo-window suggestion"><small>Suggestion from Account Manager</small><p>Default Acme renewals to annual?</p><span className="fake-submit">Ready for review</span></div>}</div>
        </div>}
      </div>
    </article>
  );
}

export default function Features() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  return (
    <section id="features" className="wrap section" data-animations-paused={!playing}>
      <Reveal><h2>Everything you’d want in a teammate</h2><p className="feature-intro">Give each Bot its own job. They work in parallel, hand off to each other, and keep the team up to date.</p></Reveal>
      <button type="button" className="button small demo-toggle" onClick={() => setPlaying(!playing)}>{playing ? "Pause animations" : "Play animations"}</button>
      <div className="feature-grid">
        {features.map((feature, index) => (
          <Reveal key={feature.title}><FeatureCard feature={feature} index={index} playing={playing} /></Reveal>
        ))}
      </div>
    </section>
  );
}
