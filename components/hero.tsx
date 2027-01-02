import Image from 'next/image';
import HeroImage from '../public/hero.jpg'

export default function Hero() {
  return (
    <section id="home" className="relative h-screen overflow-hidden bg-[#F4F0E8]">

      {/* Background image */}
      <div className="absolute inset-0 lg:left-[50%] w-screen lg:w-[50vw] top-[25%] lg:top-0">
        <Image
          src={HeroImage}
          alt="Charity work"
         fill
          preload={true}
          className="object-cover object-center"
        />
      </div>

      {/* Gradient fade */}
    <div className="
  absolute inset-0
  bg-gradient-to-b
  from-zinc-100
  via-zinc-100
  to-transparent
  lg:[background:linear-gradient(90deg,#f4f4f5_0%,#f4f4f5_48%,rgba(244,244,245,0.95)_50%,rgba(244,244,245,0.75)_55%,rgba(244,244,245,0.3)_70%,transparent_85%)]
" />

      {/* Content */}
      <div className="relative z-10 
  flex min-h-screen lg:items-center items-start
  px-8
  lg:pl-16
  xl:pl-24
  2xl:pl-40  max-w-7xl py-24  ">

        <div className="max-w-3xl text-left">

          <p className="mb-2 lg:mb-6 font-semibold uppercase tracking-widest text-green-600">
            Governance for the common good
          </p>

          <h1 className="text-5xl font-title font-semibold tracking-tight text-[#17243A] md:text-7xl">
            Good governance.
            <br />
            Better outcomes.
          </h1>

          <h2 className="mt-4 lg:mt-8 max-w-xl text-xl text-[#17243A] md:text-2xl">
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