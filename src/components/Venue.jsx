import { FaMapMarkerAlt, FaPhoneAlt, FaDirections } from "react-icons/fa";
import { VENUE } from "../constants/data";
import Reveal from "./Reveal";

export default function Venue() {
  return (
    <section className="relative w-full px-4 py-24">
      <div
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl shadow-2xl"
        style={{
          backgroundImage: `linear-gradient(rgba(46,46,46,0.55), rgba(109,33,60,0.75)), url(${VENUE.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Reveal variant="blur" className="flex flex-col items-center gap-4 px-6 py-16 text-center text-cream sm:px-12">
          <p className="font-heading text-xs uppercase tracking-[0.3em] text-gold">Venue</p>
          <h2 className="font-heading text-3xl sm:text-4xl">{VENUE.name}</h2>
          <p className="font-body text-cream/80">{VENUE.city}</p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ripple flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-heading text-sm text-dark shadow-lg transition-transform hover:scale-105"
            >
              <FaMapMarkerAlt /> Google Maps
            </a>
            <a
              href={VENUE.phone}
              className="btn-ripple flex items-center gap-2 rounded-full border border-gold px-6 py-3 font-heading text-sm text-cream transition-transform hover:scale-105 hover:bg-gold hover:text-dark"
            >
              <FaPhoneAlt /> Call Venue
            </a>
            <a
              href={VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ripple flex items-center gap-2 rounded-full border border-gold px-6 py-3 font-heading text-sm text-cream transition-transform hover:scale-105 hover:bg-gold hover:text-dark"
            >
              <FaDirections /> Get Directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
