import { Link } from "react-router-dom";
import { blog } from "../data/content";
import { PageTitle } from "../components/ui";

export default function Blog() {
  return (
    <>
      <PageTitle title="Flywings Blog" />
      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-[#263247] text-[17px] leading-[1.85]">
          <p className="text-brand font-bold uppercase tracking-[.16em] text-sm">{blog.kicker}</p>
          <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold text-[#07152e] mt-4 leading-tight">{blog.title}</h2>
          {blog.paragraphs.map((paragraph) => <p className="mt-4" key={paragraph}>{paragraph}</p>)}
          {blog.sections.map((section) => (
            <section key={section.heading}>
              <h3 className="text-[#07152e] font-extrabold text-[clamp(1.35rem,2.5vw,1.8rem)] mt-10 mb-4">{section.heading}</h3>
              {section.paragraphs.map((paragraph) => <p className="mb-4" key={paragraph}>{paragraph}</p>)}
              {section.points && (
                <ul className="space-y-3 my-4">
                  {section.points.map(([title, text]) => (
                    <li key={title}><strong>{title}</strong> — {text}</li>
                  ))}
                </ul>
              )}
              {section.after?.map((paragraph) => <p className="mb-4" key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
          <p className="font-extrabold text-[#e91d2a] text-lg my-6">{blog.signoff}</p>
          <p className="mt-6 border-l-4 border-[#ed1c24] bg-slate-50 rounded-xl px-5 py-4 font-semibold">
            {blog.cta} <Link className="text-[#ed1c24] underline" to="/training">View training programmes</Link>
          </p>
        </div>
      </article>
    </>
  );
}
