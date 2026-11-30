import { campuses } from "../data/content";
import { Eyebrow, PageTitle } from "../components/ui";

export default function Campus() {
  return (
    <>
      <PageTitle title="Our Campus & Facilities" />
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <Eyebrow>Our Campus</Eyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-4">Train at Our <span className="text-brand">World-Class Campuses</span></h2>
          </div>
          <div className="mt-14 grid lg:grid-cols-2 gap-8">
            {campuses.map((campus) => (
              <article className="bg-white rounded-3xl overflow-hidden shadow-lg" key={campus.name}>
                <div className="relative h-64">
                  <iframe className="w-full h-full" loading="lazy" src={campus.map} title={campus.name} />
                  <span className="absolute top-4 left-4 bg-brand text-white text-xs font-bold px-3 py-1.5 rounded-full">{campus.badge}</span>
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl font-bold text-ink">{campus.name}</h3>
                  <p className="mt-2 flex gap-2">
                    <svg className="w-5 h-5 text-brand shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
                    {campus.address}
                  </p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm">
                    {campus.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
