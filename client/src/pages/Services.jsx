import { Link } from "react-router-dom";
import { PageTitle } from "../components/ui";

export default function Services() {
  return (
    <>
      <PageTitle title="Our Services" />
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-[2rem] overflow-hidden min-h-[360px] sm:min-h-[440px] bg-ink shadow-2xl">
            <img alt="Flywings aviation training, aircraft maintenance and drone operations" className="absolute inset-0 w-full h-full object-cover" src="/assets/services-banner.png" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071126]/95 via-[#071126]/65 to-[#071126]/15" />
            <div className="relative z-10 max-w-2xl px-7 py-12 sm:px-12 sm:py-16 text-white">
              <div className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs sm:text-sm font-bold tracking-widest uppercase">The Flywings Group</div>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold leading-tight mt-6">One Group. <span className="text-red-400">Multiple Aviation Businesses.</span></h2>
              <p className="mt-5 max-w-xl text-white/85 text-base sm:text-lg leading-relaxed">From aviation career training to aircraft maintenance and next-generation drone skills, explore the Flywings ecosystem.</p>
              <div className="mt-7 inline-flex items-center rounded-xl bg-white px-4 py-3 shadow-xl">
                <img alt="Official Flywings Simulator Training Centre logo" className="w-44 max-w-full h-auto object-contain" src="/assets/logo.png" />
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Link className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-lg hover:-translate-y-1 hover:shadow-xl transition" to="/training">
              <span className="w-12 h-12 rounded-2xl bg-red-50 text-brand grid place-items-center text-2xl">✈</span>
              <h3 className="font-display text-xl font-extrabold text-ink mt-5 group-hover:text-brand">Flywings Simulator Training Centre</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">Career-focused training in cabin crew, ground staff, hospitality and customer service.</p>
              <span className="inline-flex mt-5 font-bold text-brand">Explore Training →</span>
            </Link>
            <a className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-lg hover:-translate-y-1 hover:shadow-xl transition" href="https://flywingsmro.com/" target="_blank" rel="noreferrer">
              <span className="w-12 h-12 rounded-2xl bg-white border border-slate-100 grid place-items-center overflow-hidden p-1">
                <img alt="Flywings MRO logo" className="w-full h-auto object-contain" src="/assets/mro-logo.png" />
              </span>
              <h3 className="font-display text-xl font-extrabold text-ink mt-5 group-hover:text-brand">Flywings MRO</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">Visit the Flywings MRO website for aircraft maintenance, repair and overhaul information.</p>
              <span className="inline-flex mt-5 font-bold text-brand">Visit Website ↗</span>
            </a>
            <a className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-lg hover:-translate-y-1 hover:shadow-xl transition" href="https://flywingsdrone.in/" target="_blank" rel="noreferrer">
              <span className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 grid place-items-center text-2xl">⌁</span>
              <h3 className="font-display text-xl font-extrabold text-ink mt-5 group-hover:text-brand">Flywings Drone Training Pvt Ltd</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">Explore drone pilot training, practical flying experience and professional drone solutions.</p>
              <span className="inline-flex mt-5 font-bold text-brand">Visit Website ↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
