import { useEffect, useRef, useState } from "react";
import { courseOptions, whatsapp } from "../data/content";

export function PageTitle({ title, subtitle = "Flywings Simulator Training Centre | Official website preview" }) {
  return (
    <div className="max-w-[1200px] mx-auto mt-6 mb-2 px-6">
      <h1 className="text-[clamp(1.8rem,4vw,3rem)] font-extrabold leading-tight text-[#10243a]">{title}</h1>
      <p className="text-slate-500 mt-2">{subtitle}</p>
    </div>
  );
}

export function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-brand font-bold uppercase tracking-[.2em] text-sm">
      <span className="w-8 h-[2px] bg-brand" />
      {children}
    </span>
  );
}

export function Counter({ to }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1800, 1);
        setValue(Math.floor(to * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.disconnect();
    }, { threshold: 0.5 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [to]);
  return <span ref={ref}>{value}</span>;
}

export function EnquiryForm() {
  const [note, setNote] = useState("");

  function onSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setNote(`Thank you ${data.name}! We'll contact you soon.`);
    const text = `Hello FWSTC, I want to enquire about admission.\nName: ${data.name}\nPhone: ${data.phone}\nCourse: ${data.course}${data.email ? `\nEmail: ${data.email}` : ""}${data.message ? `\nMessage: ${data.message}` : ""}`;
    window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    event.currentTarget.reset();
  }

  return (
    <form className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl space-y-4" onSubmit={onSubmit}>
      <h3 className="font-display text-3xl font-bold text-ink">Apply For Admission</h3>
      <p className="text-sm text-slate-500">Fill in your details & we'll get back to you.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <input className="w-full bg-slate-50 border border-slate-200 focus:border-brand rounded-xl px-4 py-3.5" name="name" placeholder="Full Name" required />
        <input className="w-full bg-slate-50 border border-slate-200 focus:border-brand rounded-xl px-4 py-3.5" name="phone" pattern="[0-9+\s-]{10,15}" placeholder="Phone Number" required />
      </div>
      <input className="w-full bg-slate-50 border border-slate-200 focus:border-brand rounded-xl px-4 py-3.5" name="email" placeholder="Email Address" type="email" />
      <select className="w-full bg-slate-50 border border-slate-200 focus:border-brand rounded-xl px-4 py-3.5" name="course" required defaultValue="">
        <option value="" disabled>Select a Course</option>
        {courseOptions.map((course) => <option key={course}>{course}</option>)}
      </select>
      <textarea className="w-full bg-slate-50 border border-slate-200 focus:border-brand rounded-xl px-4 py-3.5 resize-none" name="message" placeholder="Your Message" rows="3" />
      <button className="group w-full bg-brand hover:bg-brand-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-brand/30 flex items-center justify-center gap-2" type="submit">
        Submit Application
        <svg className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
      </button>
      {note && <p className="text-sm font-semibold text-ink">{note}</p>}
    </form>
  );
}
