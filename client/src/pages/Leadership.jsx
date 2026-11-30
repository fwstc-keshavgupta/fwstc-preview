import { leaderLinks, leaders } from "../data/content";
import { PageTitle } from "../components/ui";

export default function Leadership({ detailed = false }) {
  return (
    <>
      <PageTitle title={detailed ? "Leadership" : "Management & Board"} subtitle={detailed ? "Flywings Simulator Training Centre | Official website preview" : "Flywings Simulator Training Centre"} />
      <section className="py-20 bg-[#07152e] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-sky-300 text-xs font-bold tracking-[.16em] uppercase">Leadership & Governance</p>
          <h2 className="font-display text-4xl sm:text-5xl font-black mt-4">Our Management Team</h2>
          <p className="mt-4 max-w-3xl text-slate-300">
            {detailed
              ? "Meet the leadership and key managerial personnel of Flywings Simulator Training Centre Limited. Information below is presented from the company’s official website and should be checked against its latest disclosures."
              : "Meet the leadership and key managerial personnel of Flywings Simulator Training Centre Limited."}
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {leaders.map((person) => (
              <article className="rounded-3xl border border-white/10 bg-white/5 p-6" key={person.name}>
                <p className="text-sky-300 text-sm font-bold">{person.role}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold">{person.name}</h3>
                <p className="mt-3 text-sm text-slate-300">{detailed ? person.note : person.short}</p>
              </article>
            ))}
          </div>
          {detailed && (
            <div className="mt-10 grid md:grid-cols-2 gap-4">
              {leaderLinks.map((link) => (
                <a className="rounded-xl border border-sky-300/30 bg-sky-300/10 p-5 hover:bg-sky-300/15" href={link.href} key={link.href} target="_blank" rel="noreferrer">
                  <span className="font-bold">{link.title} ↗</span>
                  <p className="mt-2 text-sm text-slate-300">{link.text}</p>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
