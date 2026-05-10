import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";

export default function Landingpage() {
  return (
    <div className="min-h-screen bg-bg antialiased">
      <Navbar />

      <main>
        <Hero />
      </main>
    </div>
  );
}
