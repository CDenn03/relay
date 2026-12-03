import type { CSSProperties } from "react";

export type BotShape = "round" | "square" | "drop" | "dome" | "pill" | "clover" | "tilted" | "oval";

export default function BotMark({
  color = "#d5f881",
  shape = "square",
  roundEyes = false,
}: {
  color?: string;
  shape?: BotShape;
  roundEyes?: boolean;
}) {
  // Stable phases keep neighboring mascots from moving in unison.
  const phase = [...color].reduce((sum, character) => sum + character.charCodeAt(0), 0);
  const style = {
    "--bot-color": color,
    "--bot-delay": `-${(phase % 37) / 10}s`,
    "--bot-duration": `${3.6 + (phase % 9) / 10}s`,
    "--blink-delay": `-${(phase % 29) / 10}s`,
  } as CSSProperties;

  return (
    <span className="bot-mark" data-shape={shape} data-round-eyes={roundEyes} style={style} aria-hidden="true">
      <span className="bot-body"><span className="bot-eyes" /></span>
    </span>
  );
}
