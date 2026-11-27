import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import HowItWorks from "@/components/home/HowItWorks";
import WhyUs from "@/components/home/WhyUs";
import Expat from "@/components/home/Expat";
import Team from "@/components/home/Team";
import Faq from "@/components/home/Faq";
import Cta from "@/components/home/Cta";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <HowItWorks />
      <WhyUs />
      <Expat />
      <Team />
      <Faq />
      <Cta />
    </main>
  );
}