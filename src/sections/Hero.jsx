import React from "react";
import SectionWrapper from "../components/SectionWrapper";
import Button from "../components/Button";
import { GoArrowRight } from "react-icons/go";
import demoImage from "../assets/DemoImage.png";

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
        <div className="min-h-screen flex flex-col justify-center items-center">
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
          <div className="flex flex-col w-full pt-[50px] gap-[20px]">
            {/* text wrapper */}
            <h3 className="font-heading text-h3 text-text hidden lg:block">
              What do you want to create?
            </h3>

            {/* cards wrapper */}
            <div className="hidden lg:flex"></div>

            {/* one card tablet&mobile only */}
            <div className="flex flex-col md:flex-row lg:hidden items-center gap-6 border border-border rounded-[16px] p-5 md:p-6 bg-white/80 backdrop-blur-xl overflow-hidden">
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
