import { useState } from "react";
import { Link } from "react-router-dom";
import { galleryCards } from "../data/content";
import { PageTitle } from "../components/ui";

export default function Gallery() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PageTitle title="Gallery" />
      <section className="py-20 bg-ink text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-brand font-bold uppercase tracking-[.2em] text-sm">Featured Gallery</p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold mt-4">Your Flight, Your Journey, Expert Guidance.</h2>
            <p className="mt-5 text-white/75 leading-relaxed">Best choice for all the aviation enthusiasts out there. FWSTC is associated with Flying Schools in New Zealand and is in business relationship with a range of Aviation Training Institutes in India.</p>
            <Link className="inline-flex items-center gap-2 mt-8 bg-brand hover:bg-white hover:text-brand text-white font-bold px-7 py-4 rounded-full transition" to="/contact">
              Get Free Quote
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </div>
          <button className="relative block w-full aspect-video rounded-3xl overflow-hidden" onClick={() => setOpen(true)} type="button">
            <img alt="FWSTC Video" className="w-full h-full object-cover" src="https://img.youtube.com/vi/FxnDyUOmW5w/hqdefault.jpg" />
            <span className="absolute bottom-4 left-4 bg-white/15 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold">▶ Watch FWSTC Training</span>
          </button>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-brand font-bold uppercase tracking-[.2em] text-sm">Inside FWSTC</p>
          <h2 className="font-display text-4xl font-extrabold text-ink mt-3">A closer look at the experience</h2>
          <p className="mt-4 max-w-2xl">Explore the people, practical learning and aviation-focused environment that make every training journey memorable.</p>
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {galleryCards.map((card) => (
              <article className="group relative min-h-[260px] sm:min-h-[330px] rounded-3xl overflow-hidden shadow-lg bg-white" key={card.title}>
                <img alt={card.title} className={`absolute inset-0 w-full h-full ${card.fit === "contain" ? "object-contain p-8 bg-white" : "object-cover"}`} src={card.src} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <span className="text-xs uppercase tracking-widest font-bold text-white/75">{card.kicker}</span>
                  <h3 className="text-xl font-extrabold mt-1">{card.title}</h3>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-3xl bg-ink text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl font-extrabold">Ready to begin? Your story starts here.</h3>
              <p className="mt-2 text-white/70">Take the next step towards a career in aviation.</p>
            </div>
            <Link className="font-bold text-brand" to="/contact">Talk to our team →</Link>
          </div>
        </div>
      </section>
      {open && (
        <div className="fixed inset-0 z-[200] bg-black/85 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-5xl aspect-video" onClick={(event) => event.stopPropagation()}>
            <iframe allow="autoplay; encrypted-media; fullscreen" className="w-full h-full rounded-2xl" src="https://www.youtube.com/embed/FxnDyUOmW5w?autoplay=1&rel=0" title="FWSTC Training" />
          </div>
        </div>
      )}
    </>
  );
}
