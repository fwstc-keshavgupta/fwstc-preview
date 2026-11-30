import { Link } from "react-router-dom";
import { partnerLogos } from "../data/content";
import { PageTitle } from "../components/ui";

export default function Home() {
  const logos = [...partnerLogos, ...partnerLogos];
  return (
    <>
      <PageTitle title="Home" />
      <section aria-label="Flywings group services" className="w-full bg-slate-950 overflow-hidden">
        <img alt="Flywings Simulators: SEP Training, MRO, Drone Training, Flight Training and Aviation and Hospitality Training" className="block w-full h-auto object-contain" src="/assets/hero.png" />
      </section>
      <section className="relative overflow-hidden bg-slate-950 text-white py-16 sm:py-24">
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 15% 20%, #dc2626 0, transparent 35%), radial-gradient(circle at 90% 80%, #2563eb 0, transparent 32%)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <div className="mb-6 flex justify-center lg:justify-start">
              <img alt="Flywings FTO logo" className="w-full max-w-[340px] sm:max-w-[420px] h-auto object-contain drop-shadow-2xl" src="/assets/fto-logo.png" />
            </div>
            <p className="text-red-400 font-bold tracking-[.25em] uppercase text-xs sm:text-sm">A New Journey Is About to Take Flight</p>
            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">Your Dream Has <span className="text-red-500">Wings.</span></h2>
            <p className="mt-5 text-xl sm:text-2xl font-semibold">Flywings FTO <span className="text-red-400">Coming Soon</span></p>
            <p className="mt-4 max-w-xl text-slate-300 leading-relaxed">The sky is not the limit. It is where your journey begins. Prepare to turn your passion for flying into a future among the clouds.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="inline-flex items-center gap-2 rounded-full bg-red-600 hover:bg-red-500 px-6 py-3 font-bold" href="mailto:info@fwstc.in?subject=Flywings%20FTO%20Enquiry">Register Your Interest →</a>
              <Link className="inline-flex items-center rounded-full border border-white/30 hover:bg-white/10 px-6 py-3 font-semibold" to="/about">Discover Flywings</Link>
            </div>
            <p className="mt-5 text-xs text-slate-400">Spread Your Wings. Fly Beyond Limits.</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-2 sm:p-3 shadow-2xl">
            <video aria-label="Flywings FTO coming soon teaser video" className="w-full aspect-video object-cover rounded-xl bg-black" controls playsInline preload="metadata">
              <source src="/assets/fto.mp4" type="video/mp4" />
            </video>
            <div className="flex items-center justify-between gap-3 px-2 py-3">
              <span className="font-bold">FLYWINGS FTO</span>
              <span className="text-xs sm:text-sm text-red-300 tracking-widest">COMING SOON</span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-14 bg-white border-b border-slate-100">
        <p className="text-center font-semibold text-slate-500 mb-8">Trusted by <span className="text-brand">world-class brands</span> and organizations of all sizes.</p>
        <div className="marquee overflow-hidden">
          <div className="marquee-track items-center gap-16 pr-16">
            {logos.map((src, index) => (
              <div className="shrink-0 h-14 w-36 grid place-items-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition" key={`${src}-${index}`}>
                <img alt="Partner" className="max-h-12 max-w-full object-contain" src={src} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
