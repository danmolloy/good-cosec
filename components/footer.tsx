
import { FaLinkedinIn } from "react-icons/fa";
import AboriginalFlag from "../public/Aboriginal_Flag.png";
import TorresStraitFlag from "../public/Torres_Strait_Islanders_Flag.svg";
import UnityPrideFlag from "../public/Unity-Pride-flag.webp";
import Image from "next/image";
import { MdOutlineEmail } from "react-icons/md";

const currentYear = new Date().getFullYear();


export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-300 px-6 pt-36 pb-8">

      <div className="mx-auto max-w-7xl">

        {/* Main footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] gap-12 pb-16">

          {/* Brand */}
          <div>
            <h2 className="text-2xl md:text-3xl tracking-tight font-medium mb-4 text-green-700">
              Common Good Governance
            </h2>

            <p className=" leading-relaxed max-w-sm">
              Practical advice. Stronger governance.
              Better outcomes for the organisations that serve our communities.
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm uppercase tracking-[0.2em]  mb-5">
              Get in touch
            </p>

            <div className="flex flex-col gap-4">

              <a
                href="mailto:Hello@CommonGoodGovernance.com.au"
                className="flex items-center gap-3 hover:text-green-700 hover:underline transition-colors"
              >
                <MdOutlineEmail size={20} />
                <span>Hello@CommonGoodGovernance.com.au</span>
              </a>

              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-green-700 hover:underline transition-colors"
              >
                <FaLinkedinIn size={19} />
                <span>LinkedIn</span>
              </a>

              <p className="">
                Brisbane, Australia
              </p>

            </div>
          </div>

          {/* Company details */}
          <div>
            <p className="text-sm uppercase tracking-[0.2em]  mb-5">
              Company details
            </p>

            <p className=" leading-relaxed">
              Thalassia Pty Ltd<br />
              ABN 85 688 857 034<br />
              Trading as Common Good Governance
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t text-zinc-600 border-zinc-600 pt-8 flex flex-col md:flex-row justify-between items-center gap-8">

          <p className="text-sm ">
            © {currentYear} Common Good Governance.
            All rights reserved.
          </p>

          <div className="flex items-center gap-3">

            <Image
              src={AboriginalFlag}
              width={36}
              height={24}
              alt="Aboriginal Flag"
              className="object-contain"
            />

            <Image
              src={TorresStraitFlag}
              width={36}
              height={24}
              alt="Torres Strait Islander Flag"
              className="object-contain"
            />

            <div className="ml-3">
              <Image
                src={UnityPrideFlag}
                width={36}
                height={24}
                alt="Unity Pride Flag"
                className="object-contain"
              />
            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}