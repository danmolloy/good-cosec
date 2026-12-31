import About from "@/components/about";
import Contact from "@/components/contact";
import Expertise from "@/components/expertise";
import Hero from "@/components/hero";
import Intro from "@/components/intro";
import WhyUs from "@/components/whyUs";

export default function Home() {

  return (
    <div className=" flex flex-col font-sans bg-[#F4F0E8]">
      <Hero />
      <Intro />
      <Expertise />
      <WhyUs />
      <About />
      <Contact />
    </div>
  );
}
