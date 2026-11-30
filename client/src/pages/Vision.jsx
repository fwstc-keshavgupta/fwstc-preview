import { useState } from "react";
import { skills } from "../data/content";
import { Eyebrow, PageTitle } from "../components/ui";

const tabs = {
  mission: {
    label: "Our Mission",
    text: "To provide our customers with cost effective, world class training that consistently meets our customer expectations in the airline and service industry. To achieve this we will continue in developing our people and establish lasting relationships with our customers and suppliers.",
    points: ["Cost-effective training", "World-class standards"],
  },
  vision: {
    label: "Our Vision",
    text: "FWSTC was established with a vision of imparting viable Aviation Training Solution to Aviation Industry in general and Indian Aviation, in specific. To be responsive to our client's needs in a world that demands more every day. The increase in the demand of air travel leads to more and more employment in the aviation industry.",
  },
  objective: {
    label: "Our Objective",
    text: "With the increasing demand of cabin crew by the airlines, our objective is to provide skilled and efficient individuals to the airlines — to enhance their skills and help them achieve market standards by motivating and building their self-confidence. We guarantee 100% job assistance to individuals aspiring to join the aviation industry.",
  },
};

export default function Vision() {
  const [tab, setTab] = useState("mission");
  const current = tabs[tab];
  return (
    <>
      <PageTitle title="Our Vision, Mission & Objectives" />
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Eyebrow>Make Your Dream Come True</Eyebrow>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-ink mt-4">Why Train <span className="text-brand">With Us</span></h2>
            <div className="mt-8 inline-flex p-1.5 bg-slate-100 rounded-full gap-1 flex-wrap">
              {Object.entries(tabs).map(([key, item]) => (
                <button className={`px-5 py-2.5 rounded-full font-semibold text-sm ${tab === key ? "bg-brand text-white" : ""}`} key={key} onClick={() => setTab(key)} type="button">{item.label}</button>
              ))}
            </div>
            <p className="mt-8 text-lg leading-relaxed">{current.text}</p>
            {current.points && (
              <ul className="mt-6 grid sm:grid-cols-2 gap-3 font-semibold text-ink">
                {current.points.map((point) => <li key={point}>✓ {point}</li>)}
              </ul>
            )}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
              {skills.map((skill) => <div className="p-3 rounded-xl bg-slate-50 border border-slate-100" key={skill}>{skill}</div>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img alt="Cabin crew trainee at Flywings" className="rounded-3xl h-72 w-full object-cover shadow-xl" src="https://fwstc.in/wp-content/uploads/2026/05/1.webp" />
            <img alt="Ground staff trainee" className="rounded-3xl h-72 w-full object-cover shadow-xl mt-12" src="https://fwstc.in/wp-content/uploads/2026/05/WhatsApp-Image-2025-11-26-at-5.20.06-PM.webp" />
          </div>
        </div>
      </section>
    </>
  );
}
