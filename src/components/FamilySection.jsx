import { FAMILY } from "../constants/data";
import Reveal from "./Reveal";

function FamilyColumn({ data, align }) {
  return (
    <Reveal variant={align === "left" ? "left" : "right"} className="flex-1">
      <div className="glass gradient-border h-full rounded-2xl px-6 py-10 text-center shadow-lg sm:px-8">
        <h3 className="font-heading text-xl text-maroon">{data.label}</h3>
        <div className="mt-6 flex flex-col gap-4">
          {data.members.map((m) => (
            <div key={m.role}>
              <p className="font-heading text-xs uppercase tracking-widest text-gold">{m.role}</p>
              <p className="font-body text-dark/80">{m.name}</p>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function FamilySection() {
  return (
    <section className="relative w-full bg-cream px-4 py-24">
      <Reveal variant="up" className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl text-maroon sm:text-4xl">With Love, Our Families</h2>
        <p className="mt-2 font-body text-dark/60">United in celebrating this beautiful union.</p>
      </Reveal>

      <div className="mx-auto mt-16 flex max-w-4xl flex-col items-stretch gap-8 sm:flex-row sm:items-center">
        <FamilyColumn data={FAMILY.bride} align="left" />

        <div className="flex items-center justify-center sm:flex-col">
          <div className="hidden h-32 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent sm:block" />
          <span className="mx-4 font-decorative text-3xl text-gold">&amp;</span>
          <div className="hidden h-32 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent sm:block" />
        </div>

        <FamilyColumn data={FAMILY.groom} align="right" />
      </div>
    </section>
  );
}
