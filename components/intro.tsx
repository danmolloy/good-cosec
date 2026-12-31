export default function Intro() {
  return (
    <section className="px-6 py-16 md:py-32 from-[#F4F0E8] to-[#eee9e1] bg-linear-to-b">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-24 items-start">

        {/* Heading */}
        <div>
          <p className="text-sm uppercase tracking-[0.2em] mb-6">
            Our approach
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight">
            Good governance makes good work possible.
          </h2>
        </div>

        {/* Introduction */}
        <div className="lg:pt-10">
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            The organisations we work with improve lives, protect
            environments and serve communities, yet they face the
            same scrutiny as organisations many times their size,
            with far fewer resources.
          </p>

          <p className="text-lg md:text-xl leading-relaxed text-neutral-600 mb-6">
            We bring senior legal, governance, risk, finance,
            strategy and AI expertise to the for-purpose and public
            sectors.
            No jargon, no templates, no reports that sit in a drawer.
          </p>
                    <p className="text-lg md:text-xl leading-relaxed text-neutral-600 font-semibold">
You focus on the mission. We'll handle the fine print.
        </p>
        </div>

      </div>
    </section>
  );
}