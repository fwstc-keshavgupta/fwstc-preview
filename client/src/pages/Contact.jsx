import { email, phone, phoneHref } from "../data/content";
import { EnquiryForm, Eyebrow, PageTitle } from "../components/ui";

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact Us" />
      <section className="py-24 bg-ink relative overflow-hidden">
        <div className="absolute inset-0 grid-lines" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/20 rounded-full blur-[140px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <Eyebrow>Join Us</Eyebrow>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold mt-4 leading-tight">Ready to Start Your <span className="text-gradient">Aviation Career?</span></h2>
            <p className="mt-6 text-white/70 text-lg max-w-lg">Learn the skills. Build the confidence. Apply for admission today and take off with Flywings Simulator Training Centre.</p>
            <div className="mt-10 space-y-4">
              <a className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-brand transition max-w-md" href={phoneHref}>
                <span className="w-12 h-12 rounded-xl bg-brand grid place-items-center shrink-0">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.2 1z" /></svg>
                </span>
                <span>
                  <span className="block text-white/50 text-xs">Call Us</span>
                  <span className="font-bold">{phone}</span>
                </span>
              </a>
              <a className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-brand transition max-w-md" href={`mailto:${email}`}>
                <span className="w-12 h-12 rounded-xl bg-brand grid place-items-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></svg>
                </span>
                <span>
                  <span className="block text-white/50 text-xs">Email Us</span>
                  <span className="font-bold">{email}</span>
                </span>
              </a>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
