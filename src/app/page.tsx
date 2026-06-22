import { NavBar } from "@/components/marketing/NavBar";
import { Hero } from "@/components/marketing/Hero";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { Features } from "@/components/marketing/Features";
import { CtaBanner } from "@/components/marketing/CtaBanner";
import { Footer } from "@/components/marketing/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-white">
      <NavBar />
      <Hero />
      <HowItWorks />
      <Features />
      <CtaBanner />
      <Footer />
    </div>
  );
}
