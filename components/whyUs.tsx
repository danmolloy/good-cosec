import { FaCog, FaShapes, FaBalanceScale, FaAward, FaHandshake, FaChartLine } from "react-icons/fa";


const reasons = [
  {
    key: 1,
    title: "Multidisciplinary expertise",
    text: "Our capabilities span governance, law, risk, audit, assurance, finance and strategy. This breadth allows us to consider organisational challenges from multiple perspectives and provide integrated advice that addresses the underlying issues, not just individual symptoms.",
    icon: <FaShapes />
  },
  {
    key: 2,
    title: "Senior-level experience",
    text: "Our advice is informed by executive and board-level experience across professional services, government and the for-purpose sector. Clients benefit from direct access to experienced practitioners who understand the responsibilities of organisational leaders and the expectations of regulators and oversight bodies.",
    icon: <FaAward />
  },
  {
    key: 3,
    title: "Independent and objective advice",
    text: "We provide independent, evidence-informed advice that supports sound decision-making and effective organisational oversight. Our recommendations are grounded in professional judgement, relevant standards and legislative requirements.",
    icon: <FaBalanceScale />
  },
  {
    key: 4,
    title: "Practical, proportionate solutions",
    text: "We recognise that organisations operate within different regulatory, financial and operational constraints. Our approach is tailored to the scale, complexity and risk profile of each engagement, delivering solutions that are both fit for purpose and capable of implementation.",
    icon: <FaCog />
  },
  {
    key: 5,
    title: "Collaborative delivery",
    text: "We work alongside clients, stakeholders and internal teams to understand their operating environments, build shared understanding and develop solutions that can be sustained beyond the engagement.",
    icon: <FaHandshake />
  },
  {
    key: 6,
    title: "Commitment to outcomes",
    text: "Our focus extends beyond producing reports and recommendations. We aim to strengthen organisational capability, improve governance practices and deliver tangible outcomes that support long-term performance and accountability.",
    icon: <FaChartLine />
  }
];

export default function WhyUs() {
  return (
    <section id="why-us" className=" px-6 py-16 md:py-32">
      <div className="mx-auto max-w-7xl">

        {/* Section introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-24 mb-20">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] mb-6">
              Why Common Good
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight">
              A different kind of advisory partner.
            </h2>
          </div>

          <div className="lg:pt-10">
            <p className="text-lg md:text-xl leading-relaxed max-w-2xl">
              Good advice requires more than technical expertise.
              It requires experience, independence and an understanding
              of the people and organisations behind the decisions.
            </p>
          </div>
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 lg:gap-x-16">

          {reasons.map((item) => (
            <article
              key={item.key}
              className="border-t border-[#1D1D1D]/20 py-10 md:py-12"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="text-2xl text-green-600">
                  {item.icon}
                </div>

               {/*  <span className="text-sm text-[#1D1D1D]/40">
                  0{item.key}
                </span> */}
              </div>

              <h3 className="text-xl md:text-2xl leading-snug tracking-tight mb-4">
                {item.title}
              </h3>

              <p className="text-base leading-relaxed text-[#1D1D1D]/70">
                {item.text}
              </p>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}