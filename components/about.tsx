import SectionByline from "./sectionByline";
import ContactImage from "../public/contact.jpg"
import Image from "next/image";

const text = [
  {
    key: 0,
    title: "Strong Foundations",
    text: "We help organisations build the structures that good governance depends on: constitutions, governance frameworks, delegations, board and committee support, policies and processes, and company secretarial services. The result is an organisation that runs smoothly, meets every obligations and is ready to grow."
  },
  {
    key: 1, 
    title: "Sound Decisions",
    text: "We help boards and leaders set clear direction and make decisions that stand up to scrutiny. That includes strategic planning, funding strategy and grant readiness, risk appetite, business cases and policy development, so your ambitions are realistic, resourced and aligned with your mission."
  },
  {
    key: 2, 
    title: "Lasting Trust",
    text: "We help organisations show regulators, funders and communities that they can be trusted. Drawing on deep not-for-profit and government expertise, we bring risk management, audit and assurance, compliance and reporting, and responsible AI governance, so you can demonstrate accountability and protect your reputation for the long term."
  }
  
]

export default function About() {
  return (
    <section id="our-story" className=" px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-24">

          {/* Left column */}
          <div className="">
            <SectionByline text="Who we are" />

            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-8">
              Professional expertise. A common purpose.
            </h2>

            {/* <p className="text-lg md:text-xl leading-relaxed">
              Helping organisations do good work, well.
            </p> */}
            <div className="mt-12 self-center">
              <Image src={ContactImage}  alt="Friendly faces" width={290} height={390}/>
            </div>
          </div>

          {/* Right column */}
          <div className="lg:pt-10 space-y-6">

            <p className="text-base md:text-lg leading-relaxed">
              Common Good Governance is an Australian professional
              services firm providing specialist advisory and consulting
              services to government, not-for-profit and for-purpose
              organisations.
            </p>

            <p className="text-base md:text-lg leading-relaxed">
              Based in Brisbane, we bring together experience across
              governance, legal and regulatory compliance, risk
              management, audit, assurance, finance and organisational
              strategy.
            </p>

            <p className="text-base md:text-lg leading-relaxed">
              We understand the complexity of the environments in
              which our clients operate. From statutory accountability
              and public sector integrity to organisational sustainability
              and community impact, we recognise that effective
              governance requires both technical expertise and an
              appreciation of the broader context in which decisions
              are made.
            </p>

            <p className="text-base md:text-lg leading-relaxed">
              Our approach is founded on independence, integrity,
              collaboration and practical outcomes. We work closely
              with clients to understand their objectives, identify
              challenges and deliver solutions that strengthen
              organisational capability and support effective
              performance.
            </p>

            <p className="text-base md:text-lg leading-relaxed">
              We believe professional services should contribute
              more than compliance. They should help organisations
              become stronger, more accountable and better equipped
              to deliver on their responsibilities.
            </p>

          </div>
        </div>



      </div>
    </section>
  );
}