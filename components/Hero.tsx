"use client";

import { motion, useReducedMotion } from "framer-motion";
import HeroDemo from "./HeroDemo";

const headline = "A little help. A lot more done.";

export default function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-heading">
          <p className="hero-eyebrow"><strong>RELAY</strong><span>Your everyday AI team</span></p>
          <h1 aria-label={headline}>
            {headline.split(" ").map((word, index) => (
              <span key={`${index}-${word}`} aria-hidden="true">
                <motion.span
                  className="hero-word"
                  initial={false}
                  animate={reduced ? undefined : { opacity: [0.65, 1], y: ["36%", "0%"], rotateX: [-35, 0] }}
                  transition={{ delay: index * 0.075, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >{word}</motion.span>{" "}
              </span>
            ))}
          </h1>
          <div className="cluster">
            <a className="button accent" href="#demo">Explore the demo ↗</a>
            <a className="button" href="#use-cases">See use cases</a>
          </div>
        </div>
        <p className="lead hero-summary"><strong>More room for the work that matters.</strong> Give your AI teammates a task, follow their progress, and review the finished work together.</p>
        <HeroDemo />
      </div>
    </section>
  );
}
