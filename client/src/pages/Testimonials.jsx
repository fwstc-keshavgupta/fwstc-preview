import { useState } from "react";
import { testimonialFiles } from "../data/content";
import { Eyebrow, PageTitle } from "../components/ui";

export default function Testimonials() {
  const [shown, setShown] = useState(12);
  const [active, setActive] = useState(null);
  const visible = testimonialFiles.slice(0, shown);

  return (
    <>
      <PageTitle title="Testimonials & Success Stories" />
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Eyebrow>Testimonials</Eyebrow>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-4">Success Stories of <span className="text-brand">Our Students</span></h2>
          <p className="mt-4 max-w-2xl">A visual wall of real student feedback and success moments from the FWSTC family. Select any image to view it full-size.</p>
          <div className="mt-6 inline-flex items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow">
            <div className="font-display text-4xl font-extrabold text-ink">4.9</div>
            <div>
              <div className="text-brand tracking-widest">★★★★★</div>
              <div className="text-sm text-slate-500">Loved by our students</div>
            </div>
          </div>
          <div className="mt-12 columns-2 md:columns-3 lg:columns-4 gap-4">
            {visible.map((src, index) => (
              <button className="mb-4 block w-full overflow-hidden rounded-2xl bg-white shadow ring-1 ring-slate-200" key={src} onClick={() => setActive(index)} type="button">
                <img alt={`Student testimonial ${index + 1}`} className="w-full h-auto" src={src} />
              </button>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            {shown < testimonialFiles.length && (
              <button className="border-2 border-ink hover:bg-ink hover:text-white text-ink font-bold px-7 py-3.5 rounded-full" onClick={() => setShown((count) => count + 12)} type="button">Load More Stories</button>
            )}
            <a className="font-bold text-brand" href="https://www.instagram.com/stories/highlights/18104525998235636/" target="_blank" rel="noreferrer">View Successful Stories ↗</a>
          </div>
        </div>
      </section>
      {active !== null && (
        <div className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-4" onClick={() => setActive(null)}>
          <button className="absolute left-4 text-white text-4xl" onClick={(event) => { event.stopPropagation(); setActive((index) => (index - 1 + testimonialFiles.length) % testimonialFiles.length); }} type="button">‹</button>
          <img alt="Testimonial" className="max-h-[85vh] max-w-full rounded-xl" src={testimonialFiles[active]} />
          <button className="absolute right-4 text-white text-4xl" onClick={(event) => { event.stopPropagation(); setActive((index) => (index + 1) % testimonialFiles.length); }} type="button">›</button>
        </div>
      )}
    </>
  );
}
