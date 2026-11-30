import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { email, phone, phoneHref, socials, whatsappLink } from "../data/content";

const linkClass = () => "nav-link hover:text-brand transition";

function Social({ className = "w-4 h-4" }) {
  return socials.map((item) => (
    <a key={item.label} aria-label={item.label} className="hover:text-brand transition" href={item.href} target="_blank" rel="noreferrer">
      {item.label === "Facebook" && (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M14 9h3V5h-3c-2.8 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V9.5c0-.3.2-.5.5-.5z" /></svg>
      )}
      {item.label === "Instagram" && (
        <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect height="18" rx="5" width="18" x="3" y="3" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" fill="currentColor" r="1" /></svg>
      )}
      {item.label === "YouTube" && (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8zM9.7 15.1V8.9l5.8 3.1z" /></svg>
      )}
    </a>
  ));
}

function GroupMenu({ mobile }) {
  const item = mobile
    ? "py-2"
    : "block rounded-lg px-3 py-2 hover:bg-slate-50 hover:text-brand";
  return (
    <>
      <Link className={item} to="/training">Ground Staff Training</Link>
      <Link className={item} to="/training">Hospitality Training</Link>
      <Link className={item} to="/training">Customer Service Training</Link>
    </>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [wa, setWa] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (y / h) * 100 : 0);
      setShowTop(y > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white text-slate-700 antialiased min-h-screen">
      <div className="fixed top-0 left-0 h-[3px] z-[100] bg-gradient-to-r from-brand to-[#ff7a7d]" style={{ width: `${progress}%` }} />

      <div className="bg-ink text-white/80 text-xs sm:text-sm relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 sm:gap-6">
            <a className="flex items-center gap-2 hover:text-white transition" href={`mailto:${email}`}>
              <svg className="w-4 h-4 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></svg>
              {email}
            </a>
            <a className="flex items-center gap-2 hover:text-white transition" href={phoneHref}>
              <svg className="w-4 h-4 shrink-0 text-brand" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
              {phone}
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <span className="text-white/50">Follow us</span>
            <Social />
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white" id="header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <Link className="flex items-center shrink-0" to="/">
            <img alt="Flywings Simulators — official Flywings company logo" className="h-11 sm:h-12 w-auto object-contain" src="/assets/logo.png" />
          </Link>
          <nav id="site-nav" className="hidden lg:flex items-center font-semibold text-[15px] text-ink">
            <NavLink className={linkClass} to="/" end>Home</NavLink>
            <NavLink className={linkClass} to="/about">About Us</NavLink>
            <div className="relative group">
              <button className="nav-link hover:text-brand transition inline-flex items-center gap-2" type="button">
                Flywings Group Services
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 12 12"><path d="m2 4 4 4 4-4" /></svg>
              </button>
              <div className="absolute left-0 top-full pt-3 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 text-sm">
                  <div className="relative group/sub">
                    <Link className="w-full rounded-xl px-4 py-3 hover:bg-slate-50 hover:text-brand font-bold flex items-center justify-between" to="/training">
                      Flywings Simulator Training Centre Ltd <span>›</span>
                    </Link>
                    <div className="absolute left-full top-0 pl-2 w-64 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible">
                      <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-2 font-normal">
                        <GroupMenu />
                      </div>
                    </div>
                  </div>
                  <a className="block rounded-xl px-4 py-3 hover:bg-slate-50 hover:text-brand font-bold" href="https://flywingsmro.com/" target="_blank" rel="noreferrer">Flywings MRO ↗</a>
                  <a className="block rounded-xl px-4 py-3 hover:bg-slate-50 hover:text-brand font-bold" href="https://flywingsdrone.in/" target="_blank" rel="noreferrer">Flywings Drone ↗</a>
                </div>
              </div>
            </div>
            <NavLink className={linkClass} to="/campus">Our Campus</NavLink>
            <NavLink className={linkClass} to="/gallery">Gallery</NavLink>
            <NavLink className={linkClass} to="/testimonials">Testimonials</NavLink>
            <a className="nav-link hover:text-brand transition" href="https://www.instagram.com/stories/highlights/18104525998235636/" target="_blank" rel="noreferrer">Successful Stories ↗</a>
            <NavLink className={linkClass} to="/blog">Blog</NavLink>
            <NavLink className={linkClass} to="/management">Management</NavLink>
            <NavLink className={linkClass} to="/investors">Investors Info</NavLink>
            <NavLink className={linkClass} to="/faqs">FAQ</NavLink>
          </nav>
          <div className="flex items-center gap-3 shrink-0">
            <Link className="apply-now group hidden sm:inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-semibold px-5 py-3 rounded-full shadow-lg shadow-brand/30 transition whitespace-nowrap" to="/contact">
              Apply Now
              <svg className="w-4 h-4 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
            <button aria-label="Menu" className="lg:hidden w-11 h-11 grid place-items-center rounded-xl bg-ink text-white" onClick={() => setOpen((v) => !v)} type="button">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden px-6 py-4 flex flex-col font-semibold text-ink border-t border-slate-100">
            <NavLink className="py-3 border-b border-slate-100" to="/">Home</NavLink>
            <NavLink className="py-3 border-b border-slate-100" to="/about">About Us</NavLink>
            <details className="border-b border-slate-100 py-3">
              <summary className="cursor-pointer list-none flex items-center justify-between">Flywings Group Services <span className="text-brand">＋</span></summary>
              <div className="pl-3 pt-2 flex flex-col text-sm">
                <Link className="py-2 font-bold" to="/training">Flywings Simulator Training Centre Ltd</Link>
                <div className="pl-3 flex flex-col"><GroupMenu mobile /></div>
                <a className="py-2" href="https://flywingsmro.com/" target="_blank" rel="noreferrer">Flywings MRO ↗</a>
                <a className="py-2" href="https://flywingsdrone.in/" target="_blank" rel="noreferrer">Flywings Drone ↗</a>
              </div>
            </details>
            <NavLink className="py-3 border-b border-slate-100" to="/campus">Our Campus</NavLink>
            <NavLink className="py-3 border-b border-slate-100" to="/gallery">Gallery</NavLink>
            <NavLink className="py-3 border-b border-slate-100" to="/testimonials">Testimonials</NavLink>
            <a className="py-3 border-b border-slate-100 text-brand" href="https://www.instagram.com/stories/highlights/18104525998235636/" target="_blank" rel="noreferrer">Successful Stories ↗</a>
            <NavLink className="py-3 border-b border-slate-100" to="/blog">Blog</NavLink>
            <NavLink className="py-3 border-b border-slate-100" to="/faqs">FAQ</NavLink>
            <Link className="mt-3 text-center bg-brand text-white py-3 rounded-full" to="/contact">Apply Now</Link>
          </nav>
        )}
      </header>

      <Outlet />

      <footer className="bg-[#070B16] text-white/70 pt-20 pb-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10">
          <div>
            <div className="inline-block bg-white rounded-2xl px-4 py-3">
              <img alt="FWSTC Logo" className="h-11 w-auto" src="/assets/logo.png" />
            </div>
            <p className="mt-5 leading-relaxed">To provide world class training to all aspiring aviation enthusiasts that consistently meets the expectations in the airline and service industry.</p>
            <div className="mt-6 flex gap-3">
              {socials.map((item) => (
                <a key={item.label} aria-label={item.label} className="w-11 h-11 rounded-full bg-white/5 border border-white/10 grid place-items-center hover:bg-brand hover:border-brand" href={item.href} target="_blank" rel="noreferrer">
                  <SocialIcon name={item.label} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-white font-bold text-lg mb-5">Get In Touch</h4>
            <ul className="space-y-4 text-sm">
              <li><span className="text-white font-semibold block">Gurgaon, Haryana</span>Ground Floor, Killa No. 13, Begampur Khatola, Sector 35, Gurgaon, Haryana, India, 122001.</li>
              <li><span className="text-white font-semibold block">Dwarka, Delhi</span>Plot Number 55, Parmanand Colony, Sector 12B, Dwarka, Delhi, 110078</li>
              <li>
                <a className="text-white font-semibold hover:text-brand" href="https://mail.google.com/mail/?view=cm&fs=1&to=HR@fwstc.in&su=Career%20Enquiry" target="_blank" rel="noreferrer">Careers</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-sm">
          <p>All Rights Reserved © <span>2026</span> <span className="text-white">Flywings Simulator Training Centre Limited</span></p>
          <div className="flex gap-5">
            <a className="hover:text-brand" href="https://fwstc.in/terms-and-conditions/" target="_blank" rel="noreferrer">Terms and Conditions</a>
            <a className="hover:text-brand" href="https://fwstc.in/privacy-policy/" target="_blank" rel="noreferrer">Privacy Policy</a>
            <span>Disclaimer</span>
          </div>
        </div>
        <div className="font-display font-black text-[18vw] leading-none text-white/[.03] text-center select-none mt-6 -mb-10">Flywings</div>
      </footer>

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {wa && (
          <div className="w-72 bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#075E54] text-white p-4 flex items-center gap-3">
              <img alt="" className="w-10 h-10 rounded-full bg-white p-1" src="/assets/robot.png" />
              <div>
                <div className="font-bold text-sm">Admission Counselor</div>
                <div className="text-xs text-white/80 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" />Online</div>
              </div>
              <button className="ml-auto text-white/80 text-xl" onClick={() => setWa(false)} type="button">×</button>
            </div>
            <div className="p-4 bg-[#ECE5DD]">
              <div className="bg-white rounded-xl rounded-tl-none p-3 text-sm text-ink shadow">Hi there! 👋<br />Our Admission Counselor is online. Chat with us instantly on WhatsApp.</div>
            </div>
            <a className="block text-center bg-[#25D366] text-white font-bold py-3" href={whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          </div>
        )}
        <div className="flex items-center gap-3">
          <button aria-label="Back to top" className={`w-12 h-12 rounded-full bg-ink text-white grid place-items-center shadow-xl transition hover:bg-brand ${showTop ? "" : "opacity-0 pointer-events-none"}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} type="button">↑</button>
          <button aria-label="WhatsApp" className="w-16 h-16 rounded-full bg-[#25D366] grid place-items-center shadow-2xl" onClick={() => setWa((v) => !v)} type="button">
            <img alt="WhatsApp" className="w-9 h-9" src="/assets/whatsapp.svg" />
          </button>
        </div>
      </div>
    </div>
  );
}

function SocialIcon({ name }) {
  if (name === "Facebook") return <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M14 9h3V5h-3c-2.8 0-4 1.8-4 4v2H7v4h3v8h4v-8h3l1-4h-4V9.5c0-.3.2-.5.5-.5z" /></svg>;
  if (name === "Instagram") return <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect height="18" rx="5" width="18" x="3" y="3" /><circle cx="12" cy="12" r="4" /></svg>;
  return <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8zM9.7 15.1V8.9l5.8 3.1z" /></svg>;
}
