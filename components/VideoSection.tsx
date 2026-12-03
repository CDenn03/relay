import Reveal from "./Reveal";

export default function VideoSection() {
  const trailer = process.env.NEXT_PUBLIC_TRAILER_URL;

  return (
    <section className="wrap" aria-label="Product walkthrough">
      <Reveal className="walkthrough">
        {trailer ? (
          <video controls playsInline preload="metadata" src={trailer} aria-label="Relay walkthrough" />
        ) : (
          <div className="walkthrough-copy">
            <h2>See a handoff in action.</h2>
            <p>Follow a renewal from the first request to a draft ready for review.</p>
            <a className="button accent" href="#demo">Open the chat demo ↗</a>
          </div>
        )}
      </Reveal>
    </section>
  );
}
