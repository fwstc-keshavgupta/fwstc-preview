import { board, email, offerDocs, phoneHref, reports } from "../data/content";
import { PageTitle } from "../components/ui";

export default function Investors() {
  return (
    <>
      <PageTitle title="Investor Information" subtitle="Flywings Simulator Training Centre" />
      <section className="py-20 bg-[#071126] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full border border-sky-300/30 bg-sky-300/10 px-4 py-2 text-xs sm:text-sm font-bold tracking-[.16em] uppercase text-sky-200">Corporate transparency</span>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-black">Investor <span className="text-sky-300">Information</span></h2>
          </div>
          <DocTable title="IPO & Offer Documents" kicker="Document library" headers={["Document", "Description"]} rows={offerDocs} />
          <DocTable title="Financial Results & Reports" kicker="Reports & statements" headers={["Reporting period", "Document"]} rows={reports} />
          <div className="grid lg:grid-cols-2 gap-5">
            <div className="rounded-3xl border border-white/10 bg-white/[.04] p-6 sm:p-8">
              <p className="text-sky-200 text-xs font-bold tracking-[.16em] uppercase">Corporate information</p>
              <h3 className="mt-2 font-display text-2xl font-black">Company & Registered Office</h3>
              <dl className="mt-5 space-y-4 text-sm">
                <Item label="Company name" value="Flywings Simulator Training Centre Limited" />
                <Item label="CIN" value="U80903HR2011PLC101229" />
                <Item label="Registered office" value="Ground Floor, Killa No. 13, Begampur Khatola, Sector 35, Gurugram, Haryana 122001, India" />
                <Item label="Investor / company email" value={<a className="text-sky-200 font-bold" href={`mailto:${email}`}>{email}</a>} />
                <Item label="Telephone" value={<a className="text-sky-200 font-bold" href={phoneHref}>+91 73033 31098</a>} />
                <Item label="Company Secretary & Compliance Officer" value="Mr. Sandeep Kumar" />
              </dl>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[.04] p-6 sm:p-8">
              <p className="text-sky-200 text-xs font-bold tracking-[.16em] uppercase">Leadership & governance</p>
              <h3 className="mt-2 font-display text-2xl font-black">Board & Key Managerial Personnel</h3>
              <p className="mt-3 text-sm text-slate-300">Company leadership and board roles.</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">
                {board.map((person) => <li key={person}>• {person}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function DocTable({ kicker, title, headers, rows }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[.04] p-5 sm:p-8 mb-8">
      <p className="text-sky-200 text-xs font-bold tracking-[.16em] uppercase">{kicker}</p>
      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-black">{title}</h3>
      <div className="overflow-x-auto mt-5">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/15 text-slate-300">
              {headers.map((header) => <th className="py-3 pr-4" key={header}>{header}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map(([left, right]) => (
              <tr className="border-b border-white/10" key={left}>
                <td className="py-4 pr-4 font-bold">{left}</td>
                <td className="py-4 pr-4 text-slate-300">{right}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Item({ label, value }) {
  return (
    <div>
      <dt className="text-slate-400">{label}</dt>
      <dd className="mt-1 font-bold">{value}</dd>
    </div>
  );
}
