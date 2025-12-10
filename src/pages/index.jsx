import Footer from "../components/Footer";
import SpatialAudio from "../components/SpatialAudio";

import DeviceShowcasePro from "../components/DeviceShowcasePro";
import StudioSection from "../components/StudioSection";

import FloatingWindowsSection from "../components/FloatingWindowsSection";

import Head from "next/head";

import AnimatedWaves from "../components/AnimatedWaves";
import HeroSection from "../components/Hero";
import AppGridSection from "../components/AppGrid";
import FutureStudio from "../components/FutureStudio";

// NEW Sections
import SectionWrapper from "../components/SectionWrapper";
import FeatureCards from "../components/FeatureCards";

import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import StartExperience from "../components/StartExperience";

// Footer

export default function Home() {
  return (
    <>
      <Head>
        <title>FutureOS — Experience the New Dimension</title>
        <meta
          name="description"
          content="VisionOS-style futuristic interface with spatial UI, floating windows, AI tools, and next-gen navigation."
        />
        
      </Head>

      {/* BACKGROUND */}
      <AnimatedWaves />

      {/* HERO */}
      <HeroSection />

      {/* APPS */}
      <SectionWrapper id="apps" className="py-24">
        <AppGridSection />
      </SectionWrapper>

      {/* DEVICE SHOWCASE */}
      {/* <SectionWrapper id="devices" className="py-28">
        <DeviceShowcasePro
          frameSrc="/images/device-frame.svg"
          screenSrc="/images/device-screen.svg"
          width={420}
          height={880}
        />
      </SectionWrapper> */}

      {/* FEATURE CARDS */}
      <SectionWrapper id="features" className="py-1">
        <FeatureCards />
      </SectionWrapper>

      {/* FUTURE STUDIO */}
      <SectionWrapper id="studioTools" className="py-15">
        <FutureStudio />
      </SectionWrapper>

      {/* FLOATING WINDOWS */}
      <SectionWrapper id="windows" className="py-28">
        <FloatingWindowsSection />
      </SectionWrapper>

      {/* TESTIMONIALS */}
      <SectionWrapper id="testimonials" className="py-24">
        <Testimonials />
      </SectionWrapper>

      {/* PRICING */}
      <SectionWrapper id="pricing" className="py-24">
        <Pricing />
      </SectionWrapper>

      {/* START EXPERIENCE */}
      <SectionWrapper id="start" className="py-28">
        <StartExperience />
      </SectionWrapper>
      <section className="py-28">
        <StudioSection />
      </section> 

      {/* FOOTER */}
      <Footer />
    </>
  );
}
