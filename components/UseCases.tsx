"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import BotMark from "./BotMark";

const jobs = [
  { name: "Sales", title: "Prepare for the renewal review", text: "Pull account activity, flag upcoming renewals, and draft an update for each owner.", color: "#d5f881" },
  { name: "Support", title: "Sort a busy inbox", text: "Group requests by issue, collect context, and route urgent tickets to the right person.", color: "#ffae92" },
  { name: "Finance", title: "Review incoming invoices", text: "Match invoices to purchase orders and send exceptions to accounts payable.", color: "#ffd86b" },
  { name: "Recruiting", title: "Coordinate interviews", text: "Collect availability, schedule interview slots, and share the agenda.", color: "#f7a4be" },
  { name: "Reporting", title: "Write the weekly update", text: "Collect the metrics, summarize what changed, and prepare a standup draft.", color: "#bfa5f5" },
  { name: "Release QA", title: "Verify a release candidate", text: "Run through agreed staging checks and report regressions.", color: "#a9bcff" },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const job = jobs[active];

  return (
    <section id="use-cases" className="use-cases">
      <Reveal className="wrap section split">
        <div>
          <h2>Give each teammate a job</h2>
          <div className="cluster job-selector" role="group" aria-label="Choose a role">
            {jobs.map(({ name }, index) => (
              <button key={name} className={`button ${active === index ? "accent" : ""}`}
                type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="panel job-card" aria-live="polite">
          <div key={job.name} className="enter">
            <p className="mono cluster"><BotMark color={job.color} /> {job.name}</p>
            <h3>{job.title}</h3>
            <p>{job.text}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
