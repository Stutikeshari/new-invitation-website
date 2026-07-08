import { useState } from "react";
import useLenis from "./hooks/useLenis";

import LoadingScreen from "./components/LoadingScreen";
import Envelope from "./components/Envelope";
import Hero from "./components/Hero";
import ScratchCard from "./components/ScratchCard";
import CountdownSection from "./components/Countdown";
import StoryTimeline from "./components/StoryTimeline";
import Gallery from "./components/Gallery";
import EventTimeline from "./components/EventTimeline";
import Venue from "./components/Venue";
import DressCode from "./components/DressCode";
import FamilySection from "./components/FamilySection";
import Blessings from "./components/Blessings";
import Footer from "./components/Footer";
import MusicPlayer from "./components/MusicPlayer";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import CursorGlow from "./components/CursorGlow";
import { RosePetals } from "./components/Particles";

export default function App() {
  useLenis();

  const [loading, setLoading] = useState(true);
  const [petalsActive, setPetalsActive] = useState(false);
  const [musicTrigger, setMusicTrigger] = useState(false);

  function handleEnvelopeOpen() {
    setPetalsActive(true);
    setMusicTrigger(true);
    // Petals fall for a while, then settle
    setTimeout(() => setPetalsActive(false), 6000);
  }

  return (
    <div className="relative min-h-screen w-full bg-cream">
      <CursorGlow />
      <ScrollProgress />
      <RosePetals active={petalsActive} />

      {loading && <LoadingScreen onFinish={() => setLoading(false)} />}

      {!loading && (
        <>
          <Envelope onOpen={handleEnvelopeOpen} />

          <main>
            <Hero />
            <ScratchCard />
            <CountdownSection />
            <StoryTimeline />
            <Gallery />
            <EventTimeline />
            <Venue />
            <DressCode />
            <FamilySection />
            <Blessings />
          </main>

          <Footer />

          <MusicPlayer autoPlayTrigger={musicTrigger} />
          <BackToTop />
        </>
      )}
    </div>
  );
}
