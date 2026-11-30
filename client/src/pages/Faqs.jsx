import { useState } from "react";
import { faqs, whatsappLink } from "../data/content";
import { Eyebrow, PageTitle } from "../components/ui";

export default function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageTitle title="Frequently Asked Questions" />
      <section className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-4">Frequently Asked Questions</h2>
          <p className="mt-4">Still have questions? Our admission counselor is online and ready to help you choose the right aviation career.</p>
          <a className="inline-flex mt-6 bg-[#25D366] text-white font-bold px-6 py-3 rounded-full" href={whatsappLink} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
          <div className="mt-10 space-y-4">
            {faqs.map((item, index) => (
              <div className={`faq-item border border-slate-200 rounded-2xl bg-white ${open === index ? "open border-brand/40" : ""}`} key={item.q}>
                <button className="w-full flex items-center justify-between gap-4 text-left p-5 sm:p-6" onClick={() => setOpen(open === index ? -1 : index)} type="button">
                  <span className="font-display font-bold text-ink text-lg">{item.q}</span>
                  <span className={`shrink-0 w-10 h-10 rounded-full grid place-items-center text-2xl ${open === index ? "bg-brand text-white" : "bg-slate-100"}`}>+</span>
                </button>
                <div className="faq-body"><div className="overflow-hidden"><p className="px-5 sm:px-6 pb-6 leading-relaxed">{item.a}</p></div></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
