import Header from "../components/Header";
import Hero from "../components/Hero";
import Statement from "../components/Statement";
import VideoSection from "../components/VideoSection";
import Features from "../components/Features";
import UseCases from "../components/UseCases";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Statement />
        <VideoSection />
        <Features />
        <UseCases />
      </main>
      <Footer />
    </>
  );
}
