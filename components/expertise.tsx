'use client';

import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import SectionByline from './sectionByline';

const expertise = [
  {
    key: 1,
    title: "Governance and Company Secretarial Services",
    intro: "Establishing and strengthening the governance structures, frameworks and processes that support effective organisational oversight and decision-making.",
    list: [
      "Governance frameworks, policies and procedures",
      "Board and committee effectiveness and performance reviews",
      "Company secretarial and board administration services",
      "Board charters, delegations and terms of reference",
      "Director and executive advisory services",
      "Governance reviews, assessments and capability development"
    ]
  },
  {
    key: 2,
    title: "Risk, Audit and Assurance",
    intro: "Supporting organisations to identify, assess and manage risks, strengthen internal controls and provide confidence in organisational performance and accountability.",
    list: [
      "Enterprise risk management frameworks and assessments",
      "Internal audit and assurance services",
      "Audit and risk committee support",
      "Internal controls reviews and evaluation",
      "Fraud and corruption control frameworks",
      "Independent reviews and assurance engagements"
    ]
  },
  {
    key: 3,
    title: "Legal and Regulatory Compliance",
    intro: "Helping organisations understand and navigate complex legislative, regulatory and statutory obligations.",
    list: [
      "Legislative and regulatory compliance reviews",
      "Regulatory frameworks and compliance programs",
      "Corporate and organisational structuring",
      "Statutory reporting and governance obligations",
      "Policy development and review",
      "Regulatory advice, assessments and training"
    ]
  },
  {
    key: 4,
    title: "Strategy and Organisational Performance",
    intro: "Helping organisations establish clear strategic direction, strengthen organisational capability and improve performance.",
    list: [
      "Strategic and corporate planning",
      "Organisational reviews and assessments",
      "Performance frameworks and reporting",
      "Funding strategy and sustainability",
      "Program and project governance",
      "Organisational capability development"
    ]
  },
  {
    key: 5,
    title: "Public Sector Governance and Accountability",
    intro: "Specialist support for Commonwealth, state and local government entities navigating public sector governance, accountability and integrity requirements.",
    list: [
      "Public Governance, Performance and Accountability (PGPA) Act compliance",
      "Audit and risk committee establishment and support",
      "Commonwealth and state government governance frameworks",
      "Grants and procurement governance",
      "Probity, integrity and conflicts of interest",
      "Fraud and corruption prevention",
      "Performance statements and annual reporting"
    ]
  },
  {
    key: 6,
    title: "Emerging Governance and Specialist Advisory",
    intro: "Helping organisations respond to emerging risks, evolving expectations and increasingly complex operating environments.",
    list: [
      "Artificial intelligence governance and ethics",
      "Environmental, social and governance (ESG) frameworks",
      "Sustainability and environmental reporting",
      "Safeguarding and organisational integrity",
      "Specialist governance training and workshops",
      "Interim governance and company secretarial appointments"
    ]
  }
];




export default function Expertise() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (key: number) => {
    setOpenItems(current =>
      current.includes(key)
        ? current.filter(item => item !== key)
        : [...current, key]
    );
  };

  return (
    <section id="services" className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-24 mb-20">

          <div>
            <SectionByline text='What we do' />
            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight">
              Our expertise
            </h2>
          </div>

          <div className="lg:pt-10">
            <p className="text-lg md:text-xl leading-relaxed max-w-2xl">
              Common Good Governance delivers specialist professional
              services that help organisations strengthen governance,
              manage complexity and meet their responsibilities.
            </p>
          </div>

        </div>

        {/* Expertise grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24">

          {expertise.map((item) => {
            const isOpen = openItems.includes(item.key);

            return (
              <article
                key={item.key}
                className="border-t border-[#1D1D1D]/25 py-10 md:py-12"
              >
                <div className="flex gap-5 items-start">

                  <span className="text-sm text-green-600 font-medium pt-1">
                    0{item.key}
                  </span>

                  <div className="flex-1">

                    {/* Clickable heading */}
                    <button
                      type="button"
                      className='cursor-pointer'
                      onClick={() => toggleItem(item.key)}
                      aria-expanded={isOpen}
                      aria-controls={`expertise-${item.key}`}>
                        <div
                      className="w-full flex items-start justify-between gap-4 text-left group"
                    >
                      <h3 className="text-2xl md:text-3xl leading-snug tracking-tight group-hover:text-green-700 transition-colors">
                        {item.title}
                      </h3>

                      <FaChevronDown
                        className={`shrink-0 mt-2 text-sm text-green-600 transition-transform duration-700 delay-200 ease-in-out ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>

                    <p className="text-base text-start leading-relaxed text-[#1D1D1D]/75 mt-5 mb-5">
                      {item.intro}
                    </p></button>

                    {/* Expandable list */}
                    <div
                      id={`expertise-${item.key}`}
                      className={`grid transition-[grid-template-rows] duration-700 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <ul className="space-y-3 pt-2 pb-2">
                          {item.list.map((service, index) => (
                            <li
                              key={index}
                              className="flex items-start gap-3 text-sm md:text-base leading-relaxed text-[#1D1D1D]/80"
                            >
                              <span className="text-green-600 mt-0.5">
                                —
                              </span>
                              {service}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                  </div>
                </div>
              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}
