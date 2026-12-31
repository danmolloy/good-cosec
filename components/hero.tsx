import Image from 'next/image';
import HeroImage from '../public/hero.jpg'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#F4F0E8]">

      {/* Background image */}
      <div className="absolute inset-0 lg:left-[25%]">
        <Image
          src={HeroImage}
          alt="Brisbane skyline"
          fill
          preload={true}
          className="object-cover object-center"
        />
      </div>

      {/* Gradient fade */}
      <div className="
        absolute inset-0
        bg-gradient-to-r
        from-[#F4F0E8]
        via-[#F4F0E8]/90
        to-transparent
        lg:[background:linear-gradient(90deg,#F4F0E8_0%,#F4F0E8_30%,rgba(244,240,232,0.9)_45%,transparent_80%)]
      " />

      {/* Content */}
      <div className="relative z-10 
  flex min-h-screen lg:items-center items-start
  px-8
  lg:pl-16
  xl:pl-24
  2xl:pl-40  max-w-7xl py-36 lg:py-24  ">

        <div className="max-w-3xl text-left">

          <p className="mb-6 font-semibold uppercase tracking-widest text-green-700">
            Governance for the common good
          </p>

          <h1 className="text-5xl font-semibold tracking-tight text-[#17243A] md:text-7xl">
            Good governance.
            <br />
            Better outcomes.
          </h1>

          <h2 className="mt-8 max-w-xl text-xl text-[#17243A] md:text-2xl">
            Independent advisory and professional services
            for government and for-purpose organisations.
          </h2>

          <p className="hidden lg:flex mt-5 max-w-xl text-lg text-gray-700">
            We help you navigate complexity, manage risk and
            build the governance capability to achieve your mission.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/#contact" className="rounded-full bg-green-600 px-8 py-4 text-white hover:bg-green-700">
              Let's Talk →
            </a>

            <a href="/#services" className="rounded-full border border-[#17243A] px-8 py-4 text-[#17243A] hover:bg-[#17243A] hover:text-white backdrop-blur">
              Explore Our Expertise →
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}