import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import TrustedBy from "../sections/TrustedBy";
import MainFeatures from "../sections/MainFeatures";

export default function Landingpage() {
  return (
    <div className="min-h-screen bg-bg antialiased">
      <Navbar />

      <main>
        <Hero />
        <TrustedBy />
        <MainFeatures />
      </main>
    </div>
  );
}
