import React from "react";

export default function HeroTestimonial({
  value,
  description,
  className = "",
}) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <p className="text-text/80 font-body text-h3">{value}</p>
      <p className="text-text-secondary font-body text-body-md">
        {description}
      </p>
    </div>
  );
}
