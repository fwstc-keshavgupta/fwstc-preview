import { Link } from "react-router-dom";
import { phone, phoneHref } from "../data/content";
import { Counter, Eyebrow, PageTitle } from "../components/ui";

export default function About() {
  return (
    <>
      <PageTitle title="About Us" />
      <section className="py-24 relative overflow-hidden">
        <div className="absolute top-20 -left-32 w-96 h-96 bg-brand/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-16 items-center relative">
          <div className="relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img alt="Aviation Training Institute in India providing practical aviation training in Gurgaon" className="w-full h-[520px] object-cover" src="https://fwstc.in/wp-content/uploads/2024/06/cheerful-young-girl-airline-worker-touching-captain-hat-smiling-while-standing-airfield.webp" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-brand text-white rounded-3xl p-6 sm:p-7 shadow-2xl shadow-brand/40 float-y">
              <div className="font-display text-5xl font-extrabold"><Counter to={16} />+</div>
              <div className="font-semibold text-white/90">Years of Experience</div>
            </div>
            <div className="absolute top-6 -left-4 sm:-left-8 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3 float-y" style={{ animationDelay: "1.5s" }}>
              <div className="w-12 h-12 rounded-xl bg-brand/10 grid place-items-center text-brand">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 4 5v6c0 5.5 3.4 10.3 8 11 4.6-.7 8-5.5 8-11V5z" /><path d="m9 12 2 2 4-4" /></svg>
              </div>
              <div>
                <div className="font-bold text-ink text-sm">SEP Certified</div>
                <div className="text-xs text-slate-500">Safety & Emergency</div>
              </div>
            </div>
          </div>
          <div>
            <Eyebrow>About Us</Eyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-4 leading-tight">One Group. <span className="text-brand">Multiple Aviation Businesses.</span></h2>
            <p className="mt-6 text-lg leading-relaxed">Flywings brings together multiple specialised businesses serving the aviation and emerging technology sectors. With a shared commitment to professional standards, practical learning and innovation, we support aspiring professionals and industry partners through focused services across training, maintenance and drone technology.</p>
            <p className="mt-4 leading-relaxed"><strong>Flywings Simulator Training Centre</strong> delivers aviation and hospitality career training. <strong>Flywings MRO</strong> focuses on aircraft maintenance, repair and overhaul services. <strong>Flywings Drone Training Pvt Ltd</strong> supports drone pilot training and professional drone solutions. Together, our businesses reflect one vision: helping people and organisations build skills, capability and confidence for the future of aviation.</p>
            <div className="mt-6 inline-flex items-center rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm">
              <img alt="Original Flywings company logo" className="w-52 max-w-full h-auto object-contain" src="/media/logo.png" />
            </div>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="group p-5 rounded-2xl border border-slate-200 hover:border-brand/40 hover:shadow-xl hover:-translate-y-1 transition bg-white">
                <div className="w-12 h-12 rounded-xl bg-brand text-white grid place-items-center mb-3 group-hover:rotate-6 transition">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" /></svg>
                </div>
                <h3 className="font-bold text-ink">Specialised Expertise</h3>
                <p className="text-sm mt-1">Dedicated teams across aviation training, aircraft maintenance and drone technology.</p>
              </div>
              <div className="group p-5 rounded-2xl border border-slate-200 hover:border-brand/40 hover:shadow-xl hover:-translate-y-1 transition bg-white">
                <div className="w-12 h-12 rounded-xl bg-ink text-white grid place-items-center mb-3 group-hover:rotate-6 transition">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></svg>
                </div>
                <h3 className="font-bold text-ink">One Shared Vision</h3>
                <p className="text-sm mt-1">Professional standards, practical capability and innovation across the Flywings group.</p>
              </div>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link className="inline-flex items-center gap-2 bg-ink hover:bg-brand text-white font-bold px-7 py-4 rounded-full transition" to="/contact">
                Get Free Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
              <a className="flex items-center gap-3" href={phoneHref}>
                <span className="w-12 h-12 rounded-full bg-brand/10 text-brand grid place-items-center">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.2 1z" /></svg>
                </span>
                <span>
                  <span className="block text-xs text-slate-500">Call Anytime</span>
                  <span className="font-bold text-ink">{phone}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" style={{ background: "linear-gradient(135deg,#f7f9fc 0%,#ffffff 55%,#fff5f5 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative max-w-lg mx-auto w-full">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-2xl">
              <img alt="Rupal Sanjay Mandavia, Chairperson and Managing Director of FWSTC" className="w-full object-cover object-top max-h-[620px] min-h-[360px]" src="https://fwstc.in/wp-content/uploads/2024/06/rm.png" />
              <div className="px-6 py-5 sm:px-8">
                <p className="font-display text-xl sm:text-2xl font-extrabold text-[#07152e]">Rupal Sanjay Mandavia</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#e91d2a]">Chairperson & Managing Director</p>
                <p className="text-sm text-slate-500 mt-1">Flywings Simulator Training Centre Limited</p>
              </div>
            </div>
          </div>
          <div>
            <span className="inline-flex rounded-full px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-[.16em] bg-red-50 text-[#d71926]">A message from our leadership</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mt-5 text-[#07152e]">Message from the <span className="text-[#e91d2a]">Chairperson & Managing Director</span></h2>
            <div className="mt-7 rounded-3xl bg-white p-7 sm:p-9 shadow-lg">
              <div className="font-display text-7xl leading-[.7] mb-5 text-[#e91d2a]/25">“</div>
              <p className="text-lg sm:text-xl leading-relaxed text-[#334155]">We, at Fly Wings Simulator, believe in nurturing not just aviators, but individuals of character. We don’t just teach; we mentor, instilling values of precision, resilience, and a shared commitment to safety.</p>
              <div className="mt-8 pt-6 flex items-center gap-4 border-t border-[#e8edf3]">
                <span className="w-12 h-1 rounded-full bg-[#e91d2a]" />
                <div>
                  <p className="font-extrabold text-[#07152e]">Rupal Sanjay Mandavia</p>
                  <p className="text-sm text-slate-500">Chairperson & Managing Director, FWSTC</p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm text-slate-500">Committed to building aviation professionals through mentorship, precision and a culture of safety.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-[2.5rem] bg-gradient-to-br from-brand to-brand-dark text-white p-10 sm:p-14 overflow-hidden shadow-2xl shadow-brand/30">
            <svg className="absolute -right-10 -bottom-10 w-80 h-80 text-white/10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>
            <div className="font-display text-8xl leading-none text-white/30 -mb-6">“</div>
            <span className="uppercase tracking-[.2em] text-sm font-bold text-white/80">Message from Founder</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-3">Why train with FWSTC?</h2>
            <p className="mt-6 text-lg text-white/90 leading-relaxed relative">The aviation industry is on the precipice of an exponential growth surge, with estimates that India will need 400 airports and 300 aircraft in the next decade. With such high growth rates expected in the country, it's no surprise that the hospitality and travel industries are also generating massive demands for quality personnel.</p>
            <p className="mt-4 text-lg text-white/90 leading-relaxed relative">This 3-month training, designed by industry experts, provides FWSTC students a comprehensive, all-inclusive training, enabling the students to write their own success stories.</p>
            <div className="mt-8 flex items-center gap-4 relative">
              <div className="w-14 h-14 rounded-full bg-white text-brand grid place-items-center font-display font-extrabold text-xl">RM</div>
              <div>
                <div className="font-bold">Rupal Sanjay Mandavia</div>
                <div className="text-white/75 text-sm">Managing Director, FWSTC</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
