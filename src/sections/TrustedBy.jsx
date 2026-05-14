import React from "react";
import SectionWrapper from "../components/SectionWrapper";

const ROW_ONE = [
  "Lumina",
  "Vertex",
  "Nebula",
  "Aura",
  "Synapse",
  "Lumino.corp",
  "Pixelforge",
  "Synergy",
];

const ROW_TWO = ["NovaLabs", "Quantum", "Nova", "syNthcore", "Vertex.io"];

export default function TrustedBy() {
  return (
    <SectionWrapper>
      <div className="flex flex-col gap-6 w-full py-2">
        {/* heading */}
        <h4 className="text-h4 font-body text-center text-text">
          Powering workflows for leading creators
        </h4>

        {/* desktop ONLY (unchanged) */}
        <div className="hidden lg:flex flex-col items-center gap-4 w-full">
          {/* row 1 */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {ROW_ONE.map((logo) => (
              <div
                key={logo}
                className="
                  text-text-secondary
                  font-body
                  text-h3
                  font-semibold
                  opacity-70
                  transition-opacity
                  hover:opacity-100
                "
              >
                {logo}
              </div>
            ))}
          </div>

          {/* row 2 */}
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {ROW_TWO.map((logo) => (
              <div
                key={logo}
                className="
                  text-text-secondary
                  font-body
                  text-h3
                  font-semibold
                  opacity-70
                  transition-opacity
                  hover:opacity-100
                "
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* tablet + mobile (MARQUEE - RUNNING) */}
        <div className="lg:hidden relative w-full overflow-hidden">
          {/* fade edges for premium feel */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent z-10" />

          <div className="flex gap-10 whitespace-nowrap animate-marquee">
            {[...ROW_ONE, ...ROW_TWO, ...ROW_ONE, ...ROW_TWO].map(
              (logo, index) => (
                <div
                  key={`${logo}-${index}`}
                  className="
                    text-text-secondary
                    font-body
                    text-h3
                    font-semibold
                    opacity-70
                    flex-shrink-0
                    transition-opacity
                    hover:opacity-100
                  "
                >
                  {logo}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
