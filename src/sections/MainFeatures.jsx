import React, { useState } from "react";
import SectionWrapper from "../components/SectionWrapper";
import Button from "../components/Button";
import ComponentLibraryUI from "../components/ComponentLibraryUI";

const FEATURES = [
  {
    id: "component-library",
    title: "Component Library",
    description:
      "Build faster with a scalable, reusable component system designed for modern UI workflows.",
  },
  {
    id: "live-preview",
    title: "Live Preview",
    description:
      "See changes instantly with real-time rendering and responsive synchronization.",
  },
  {
    id: "template-system",
    title: "Template System",
    description:
      "Pre-built templates to accelerate design and development without starting from scratch.",
  },
  {
    id: "prompt-generation",
    title: "Prompt Generation",
    description:
      "Generate structured UI prompts to speed up your design-to-code workflow.",
  },
  {
    id: "design-tokens",
    title: "Design Tokens",
    description:
      "Maintain consistency with a centralized token system for colors, spacing, and typography.",
  },
];

export default function MainFeatures() {
  const [active, setActive] = useState(FEATURES[0]);

  return (
    <SectionWrapper>
      <div className="flex flex-col w-full py-[60px] gap-[40px]">
        {/* HEADER */}
        <h1 className="font-display text-text text-h1 max-w-[716px]">
          Powerful Features for Modern Workflows
        </h1>

        {/* MAIN LAYOUT */}
        <div className="grid lg:grid-cols-[1fr_1.6fr] gap-[40px] items-stretch">
          {/* LEFT SIDE */}
          <div className="hidden lg:flex flex-col rounded-[18px] justify-center border border-text/20 p-[25px_20px] h-full">
            <div className="flex flex-col gap-4 items-start text-left">
              <h2 className="text-h2 font-display text-text">{active.title}</h2>

              <p className="text-bodylg text-text opacity-70">
                {active.description}
              </p>

              <Button variant="ghostOutline" className="w-fit mt-2" size="lg">
                Explore {active.title}
              </Button>
            </div>
          </div>

          {/* RIGHT SIDE (NOW FULLY INTERACTIVE) */}
          <div className="flex items-center justify-center h-full">
            {active.id === "component-library" ? (
              <div className="w-full max-w-[820px]">
                <ComponentLibraryUI />
              </div>
            ) : (
              <div className="text-text opacity-50">
                {/* placeholder for now */}
                Interactive preview coming soon...
              </div>
            )}
          </div>
        </div>

        {/* BOTTOM PILLS */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {FEATURES.map((feature) => {
            const isActive = active.id === feature.id;

            return (
              <Button
                size="responsive"
                key={feature.id}
                variant="pill"
                onClick={() => setActive(feature)}
                className={
                  isActive
                    ? "!bg-primary-hover !text-bg !border-primary-hover before:opacity-0"
                    : ""
                }
              >
                {feature.title}
              </Button>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
