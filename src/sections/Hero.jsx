import React from "react";
import SectionWrapper from "../components/SectionWrapper";
import Button from "../components/Button";
import { GoArrowRight } from "react-icons/go";
import demoImage from "../assets/DemoImage.png";
import HeroTestimonial from "../components/HeroTestimonial";
import HeroImage from "../assets/HeroImage.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg">
      {/* Bottom Center Gradient */}
      <div
        className="
          absolute
          left-1/2
          bottom-[-500px]
          -translate-x-1/2
          w-[1172px]
          h-[1172px]
          rounded-full
          opacity-20
          blur-[133.2px]
          pointer-events-none
          bg-[radial-gradient(circle,_#A855F7_0%,_#FFFFFF_100%)]
        "
      />

      {/* Bottom Left Gradient */}
      <div
        className="
          absolute
          left-[-400px]
          bottom-[-500px]
          w-[1172px]
          h-[1172px]
          rounded-full
          opacity-20
          blur-[133.2px]
          pointer-events-none
          bg-[radial-gradient(circle,_#A855F7_0%,_#FFFFFF_100%)]
        "
      />

      {/* Bottom Right Gradient */}
      <div
        className="
          absolute
          right-[-400px]
          bottom-[-500px]
          w-[1172px]
          h-[1172px]
          rounded-full
          opacity-20
          blur-[133.2px]
          pointer-events-none
          bg-[radial-gradient(circle,_#A855F7_0%,_#FFFFFF_100%)]
        "
      />

      {/* Content */}
      <SectionWrapper className="relative z-10">
        {/* container wrapper */}
        <div className="min-h-screen flex flex-col justify-start items-center pt-12 md:pt-20 lg:pt-28">
          {/* hero text wrapper*/}
          <div className="flex flex-col gap-[20px]">
            <div className="flex flex-col items-center text-center gap-[16px]">
              <h1 className="font-heading text-h1 text-text">
                Design Faster. <br />
                Build Cleaner Interfaces.
              </h1>
              <p className="font-body text-body text-text-secondary max-w-[713px]">
                FlowUI helps designers and developers streamline their workflow
                with reusable components, real-time previews, and modern
                collaboration tools.
              </p>
            </div>

            {/* button wrapper */}
            <div className="flex gap-[18px] items-center justify-center">
              <Button variant="primary" size="responsive">
                Get Started
              </Button>
              <Button variant="secondary" size="responsive">
                View Demo
              </Button>
            </div>
          </div>

          {/*  cards wrapper  */}
          <div className="flex flex-col w-full pt-[50px] gap-1 md:gap-6 lg:gap-0">
            {/* cards wrapper */}
            <div className="hidden md:flex items-center justify-center md:gap-10 lg:gap-15">
              <HeroTestimonial
                value={"25M+"}
                description={"Users Already Using FlowUI"}
              />
              <HeroTestimonial
                value={"4.9/5"}
                description={"Average User Satisfaction"}
              />
              <HeroTestimonial
                value={"100%"}
                description={"Open Source Guarantee"}
              />
            </div>

            {/* Hero Image - Desktop Only */}
            <div className="hidden lg:block relative mt-16 w-full max-w-[1200px] mx-auto group animate-float">
              {/* Premium Glow Effect */}
              <div
                className="
                  absolute
                  top-1/2
                  left-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                  w-[120%]
                  h-[120%]
                  bg-gradient-to-br
                  from-primary/30
                  via-accent-purple/20
                  to-accent-cyan/20
                  blur-[120px]
                  opacity-50
                  rounded-full
                  -z-10
                  pointer-events-none
                "
              />

              {/* Secondary Glow for depth */}
              <div
                className="
                  absolute
                  top-1/2
                  left-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                  w-[80%]
                  h-[80%]
                  bg-primary/20
                  blur-[80px]
                  opacity-40
                  rounded-full
                  -z-10
                  pointer-events-none
                "
              />

              <div className="relative rounded-[32px] p-2 bg-white/5 backdrop-blur-md border border-white/10 shadow-premium overflow-hidden transition-all duration-500 hover:border-white/20">
                <div className="rounded-[24px] overflow-hidden border border-border/50">
                  <img
                    src={HeroImage}
                    alt="FlowUI Dashboard Preview"
                    className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Glossy overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
              </div>

              <div className="flex flex-col items-center justify-center pt-[30px]">
                <p className="text-body-lg font-body text-text text-center max-w-[500px]">
                  Build reusable workflows, UI systems, and templates without
                  starting from zero.
                </p>
                <Button variant="ghostOutline" size="lg" className="gap-1">
                  Explore the Workflow <GoArrowRight size={25} />
                </Button>
              </div>
            </div>

            {/* one card tablet&mobile only */}
            <div className="flex flex-col md:flex-row lg:hidden items-center gap-4 border border-border rounded-[16px] p-5 md:p-6 bg-white/80 backdrop-blur-xl overflow-hidden">
              {/* left side */}
              <div className="flex flex-col flex-1 items-center md:items-start text-center md:text-left">
                {/* badge */}
                <span className="font-body text-body-sm font-semibold text-primary bg-bg-secondary px-3 py-1 rounded-full mb-4">
                  AI-Powered UI Workflow
                </span>

                {/* heading */}
                <h3 className="font-heading text-h4 text-text max-w-[450px]">
                  Create polished interfaces faster
                </h3>

                {/* description */}
                <p className="hidden md:block font-body text-body text-text-secondary mt-3 max-w-[500px]">
                  Build components, templates, and workflows without starting
                  from scratch.
                </p>

                {/* cta */}
                <Button variant="ghostOutline" size="lg" className="mt-5 group">
                  Explore the Workflow
                  <GoArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>
              </div>

              {/* right side */}
              <div className="w-full max-w-[220px] md:max-w-[300px] flex-shrink-0">
                <img
                  src={demoImage}
                  alt="Demo Image"
                  className="w-full rounded-[12px] border border-border object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </section>
  );
}
