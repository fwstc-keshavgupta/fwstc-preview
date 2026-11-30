import { Link } from "react-router-dom";
import { courses, paths, sepItems } from "../data/content";
import { Counter, Eyebrow, PageTitle } from "../components/ui";

export default function Training() {
  return (
    <>
      <PageTitle title="Training Programs" />
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Eyebrow>Flywings Simulator Training Centre</Eyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-4">Explore Our <span className="text-brand">Training Programs</span></h2>
            <p className="mt-5 text-lg">Choose from four focused programs to build professional skills for aviation and service-industry careers.</p>
          </div>
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {courses.map((course, index) => (
              <article className="group relative bg-white rounded-3xl shadow-lg" key={course.title}>
                <div className="relative">
                  <div className="relative h-60 overflow-hidden rounded-t-3xl">
                    <img alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" src={course.img} />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                    <span className="absolute top-4 left-4 bg-white/90 text-ink text-xs font-bold px-3 py-1.5 rounded-full">{course.tag}</span>
                    <span className="absolute top-4 right-4 font-display text-white/80 font-extrabold text-2xl">0{index + 1}</span>
                  </div>
                  <div className="absolute -bottom-7 right-6 w-14 h-14 rounded-2xl bg-brand text-white grid place-items-center shadow-xl shadow-brand/40 group-hover:rotate-12 transition duration-500">
                    <CourseIcon title={course.title} />
                  </div>
                </div>
                <div className="p-7 pt-10">
                  <h3 className="font-display text-2xl font-bold text-ink group-hover:text-brand">{course.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed">{course.desc}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <a className="inline-flex items-center gap-2 font-bold text-brand" href={course.link} target="_blank" rel="noreferrer">
                      Get Started
                      <svg className="w-4 h-4 group-hover:translate-x-1.5 transition" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </a>
                    <Link className="text-xs font-bold px-4 py-2 rounded-full bg-slate-100 hover:bg-ink hover:text-white" to="/contact">Enquire</Link>
                  </div>
                </div>
              </article>
            ))}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand to-brand-dark text-white p-8 flex flex-col justify-between min-h-[420px]">
              <div>
                <span className="text-white/80 uppercase tracking-[.2em] text-xs font-bold">Not sure?</span>
                <h3 className="font-display text-3xl font-extrabold mt-3 leading-tight">Get Free Career Counselling</h3>
                <p className="mt-3 text-white/85">Talk to our experts and find the aviation course that matches your goals.</p>
              </div>
              <div className="space-y-3 mt-6">
                <Link className="flex items-center justify-center bg-white text-brand font-bold py-3.5 rounded-full" to="/contact">Book Free Session</Link>
                <a className="flex items-center justify-center border-2 border-white/40 font-bold py-3.5 rounded-full" href="tel:+917303331098">+91-7303331098</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Eyebrow>Aviation Education</Eyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-4 leading-tight">Aviation Courses After 12th: <span className="text-brand block">Choose the Right Career Path</span></h2>
            <p className="mt-6 text-lg leading-relaxed">If you have completed Class 12 and are interested in an aviation career, the right training program depends on the role you want to pursue. Cabin crew training can prepare you for in-flight service and safety responsibilities, while ground staff programs focus on airport operations and passenger services.</p>
            <p className="mt-4 leading-relaxed">Students interested in service-oriented careers can also explore customer service and hospitality training. Before choosing a course, consider the eligibility requirements, training duration, practical exposure, career pathway and the skills you will develop.</p>
            <div className="mt-8 p-6 rounded-3xl bg-ink text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <div className="font-display text-xl font-bold">Plan Your Aviation Career</div>
                <div className="text-white/70 text-sm">Explore the path that matches your goals.</div>
              </div>
              <a className="inline-flex items-center gap-2 bg-brand hover:bg-white hover:text-brand text-white font-bold px-6 py-3 rounded-full transition whitespace-nowrap" href="#programs">
                EXPLORE PROGRAMS
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {paths.map((item, index) => (
              <div className={`group p-7 rounded-3xl bg-white border border-slate-200 hover:bg-brand hover:border-brand transition ${index % 2 ? "mt-10" : ""}`} key={item.n}>
                <div className="font-display text-5xl font-extrabold text-brand/15 group-hover:text-white/25 transition">{item.n}</div>
                <div className="w-14 h-14 mt-2 rounded-2xl bg-brand/10 group-hover:bg-white/20 text-brand group-hover:text-white grid place-items-center transition">
                  <PathIcon index={index} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink group-hover:text-white transition">{item.title}</h3>
                <p className="mt-2 text-sm group-hover:text-white/85 transition">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-ink text-white" id="programs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Eyebrow>Core Competency</Eyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold mt-4 leading-tight">India's Most Advanced <span className="text-gradient">Aviation Training</span> Centre</h2>
          <p className="mt-5 max-w-3xl text-white/70 leading-relaxed">Headquartered in Gurgaon, we provide Safety and Emergency Procedures (SEP) infrastructure for aviation training — serving A-rated domestic scheduled airlines, Indian non-scheduled operators and regional international carriers.</p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sepItems.map((item) => (
              <div className="group relative rounded-3xl border border-white/10 bg-white/5 hover:border-brand/60 hover:bg-white/10 p-7 overflow-hidden transition" key={item.title}>
                <div className="absolute -right-6 -top-6 w-24 h-24 bg-brand/20 rounded-full blur-xl" />
                <SepIcon title={item.title} />
                <h3 className="mt-5 font-display text-xl font-bold relative">{item.title}</h3>
                <p className="mt-2 text-sm text-white/60 relative">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4">
            <Stat value={400} label="Airports India will need in the next decade" />
            <Stat value={300} label="Aircraft required in the next decade" />
            <div className="bg-ink p-8 text-center border border-white/10">
              <div className="font-display text-5xl font-extrabold text-brand"><Counter to={3} /> <span className="text-2xl">Months</span></div>
              <div className="text-white/60 mt-2 text-sm">Expert-designed, all-inclusive training</div>
            </div>
            <Stat value={2} label="Campuses – Gurgaon & Delhi" />
          </div>
        </div>
      </section>
    </>
  );
}

function CourseIcon({ title }) {
  const pen = "none";
  if (title.startsWith("Cabin")) {
    return <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>;
  }
  if (title.startsWith("Ground")) {
    return <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="7" width="12" height="13" rx="2" /><path d="M9 7V4h6v3M9 20v2M15 20v2" /></svg>;
  }
  if (title.startsWith("Hospitality")) {
    return <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M10 6h4" /></svg>;
  }
  return <svg className="w-7 h-7" fill={pen} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><rect x="2" y="14" width="5" height="6" rx="2" /><rect x="17" y="14" width="5" height="6" rx="2" /></svg>;
}

function PathIcon({ index }) {
  const box = { className: "w-7 h-7", fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24", "aria-hidden": true };
  if (index === 0) return <svg {...box}><path d="M5 12l4 4L19 6" /></svg>;
  if (index === 1) return <svg {...box}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (index === 2) return <svg {...box}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z" /></svg>;
  return <svg {...box}><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /></svg>;
}

function SepIcon({ title }) {
  const box = { className: "w-11 h-11 text-brand relative", fill: "none", stroke: "currentColor", strokeWidth: "1.7", viewBox: "0 0 24 24", "aria-hidden": true };
  if (title.startsWith("Door")) return <svg {...box}><rect height="20" rx="2" width="14" x="5" y="2" /><path d="M15 12h.01" /></svg>;
  if (title.startsWith("Emergency")) return <svg {...box}><circle cx="13" cy="4" r="2" /><path d="M4 22l4-8 3 2v6M15 22l-2-6 3-4-3-3-4 3-2 3" /></svg>;
  if (title.startsWith("In-flight")) return <svg {...box}><path d="M12 22c4 0 7-2.7 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 3-5 5.6-5 8 0 4.3 3 7 7 7z" /></svg>;
  return <svg {...box}><path d="M2 12c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M2 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2M12 3v5" /></svg>;
}

function Stat({ value, label }) {
  return (
    <div className="bg-ink p-8 text-center border border-white/10">
      <div className="font-display text-5xl font-extrabold text-white"><Counter to={value} /></div>
      <div className="text-white/60 mt-2 text-sm">{label}</div>
    </div>
  );
}
