import { EVENT_TIMELINE } from "../constants/data";
import Reveal from "./Reveal";

export default function EventTimeline() {
  return (
    <section className="relative w-full bg-cream px-4 py-24">
      <Reveal variant="up" className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">Event Timeline</h2>
        <p className="mt-2 font-body text-dark/60">Here's how our special day will unfold.</p>
      </Reveal>

      <div className="relative mx-auto mt-16 max-w-3xl">
        {/* Vertical line */}
        <div className="absolute left-4 top-0 h-full w-[2px] bg-gradient-to-b from-gold via-pink to-gold sm:left-1/2 sm:-translate-x-1/2" />

        <div className="flex flex-col gap-10 sm:gap-12">
          {EVENT_TIMELINE.map((item, i) => {
            const fromLeft = i % 2 === 0;
            return (
              <div key={item.title} className="relative flex items-center pl-12 sm:pl-0">
                <Reveal
                  variant={fromLeft ? "left" : "right"}
                  className={`w-full sm:w-1/2 ${fromLeft ? "text-left sm:pr-8 sm:text-right" : "sm:order-2 text-left sm:pl-8"}`}
                >
                  <div className="glass gradient-border inline-block rounded-2xl px-5 py-4 shadow-md">
                    <p className="font-heading text-sm text-gold">{item.time}</p>
                    <h3 className="font-heading text-lg text-maroon">{item.title}</h3>
                    <p className="mt-1 font-body text-xs text-dark/60">{item.desc}</p>
                  </div>
                </Reveal>

                {/* Center dot */}
                <span className="absolute left-4 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-gold bg-maroon shadow-[0_0_10px_rgba(212,175,55,0.7)] sm:left-1/2" />

                <div className={`hidden w-1/2 sm:block ${fromLeft ? "order-2" : ""}`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
