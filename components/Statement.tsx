import BotMark, { type BotShape } from "./BotMark";
import Reveal from "./Reveal";

const mascots: { color: string; shape: BotShape; roundEyes?: boolean }[] = [
  { color: "#97683D", shape: "round", roundEyes: true },
  { color: "#EA4045", shape: "square" },
  { color: "#ED712E", shape: "drop" },
  { color: "#F19D38", shape: "dome" },
  { color: "#5BC67A", shape: "pill" },
  { color: "#54B9A6", shape: "clover" },
  { color: "#3C82F6", shape: "tilted" },
  { color: "#885CF5", shape: "oval" },
  { color: "#EB4699", shape: "round" },
];

export default function Statement() {
  return (
    <section className="wrap section">
      <Reveal className="split">
        <h2>A team that can take work off your plate.</h2>
        <p className="lead">Give each teammate a role. They can pick up tasks from a shared queue, hand work to each other, and ask for approval when a decision needs you.</p>
      </Reveal>
      <Reveal className="bot-row">
        {mascots.map((mascot) => (
          <span className="mascot-position" key={mascot.color}>
            <BotMark {...mascot} />
          </span>
        ))}
      </Reveal>
    </section>
  );
}
