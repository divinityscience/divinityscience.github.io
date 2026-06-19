import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoWall from "@/components/LogoWall";
import B2BPlatform from "@/components/B2BPlatform";
import Dimensions from "@/components/Dimensions";
import Simulator from "@/components/Simulator";
import SocialProof from "@/components/SocialProof";
import Careers from "@/components/Careers";
import Footer from "@/components/Footer";
import ScrollRevealInit from "@/components/ScrollRevealInit";
import SmoothScrollInit from "@/components/SmoothScrollInit";

export default function Home() {
  return (
    <>
      <ScrollRevealInit />
      <SmoothScrollInit />
      <Navbar />
      <main>
        <Hero />
        <LogoWall />
        <B2BPlatform />
        <Dimensions />
        <Simulator />
        <SocialProof />
        <Careers />
      </main>
      <Footer />
    </>
  );
}
