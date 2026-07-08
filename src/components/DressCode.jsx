import { DRESS_CODE } from "../constants/data";
import Reveal, { StaggerGroup, StaggerItem } from "./Reveal";

export default function DressCode() {
  return (
    <section className="relative w-full bg-gradient-to-b from-pink/10 to-cream px-4 py-24">
      <Reveal variant="up" className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">Dress Code</h2>
        <p className="mt-2 font-body text-dark/60">Help us paint the celebration in these beautiful hues.</p>
      </Reveal>

      <StaggerGroup className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2">
        {DRESS_CODE.map((d) => (
          <StaggerItem key={d.title} variant="scale">
            <div className="glass gradient-border flex flex-col items-center gap-4 rounded-2xl px-8 py-10 text-center shadow-lg transition-transform hover:-translate-y-2">
              <span className="text-5xl">{d.icon}</span>
              <h3 className="font-heading text-xl text-maroon">{d.title}</h3>
              <p className="font-body text-sm text-dark/60">{d.colors.join(" & ")}</p>
              <div className="flex gap-3">
                {d.swatches.map((c) => (
                  <span
                    key={c}
                    className="h-8 w-8 rounded-full border-2 border-white shadow-md"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
