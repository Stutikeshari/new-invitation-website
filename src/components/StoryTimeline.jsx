import { STORY_MILESTONES } from "../constants/data";
import Reveal, { StaggerGroup, StaggerItem } from "./Reveal";

export default function StoryTimeline() {
  return (
    <section className="relative w-full bg-cream px-4 py-24">
      <Reveal variant="up" className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">Our Story</h2>
        <p className="mt-2 font-body text-dark/60">Every love story is beautiful, but ours is our favorite.</p>
      </Reveal>

      <StaggerGroup className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {STORY_MILESTONES.map((m, i) => (
          <StaggerItem key={m.title} variant={i % 2 === 0 ? "up" : "scale"}>
            <div className="glass gradient-border group flex h-full flex-col items-center gap-3 rounded-2xl px-6 py-10 text-center shadow-lg transition-transform hover:-translate-y-2">
              <span className="text-4xl transition-transform group-hover:scale-110">{m.icon}</span>
              <h3 className="font-heading text-lg text-maroon">{m.title}</h3>
              <p className="font-body text-sm text-dark/60">{m.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
