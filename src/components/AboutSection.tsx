"use client";
import React, { forwardRef } from "react";
import data from '../data/portfolio.json'

const AboutSection = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div className="gsap-fade-in min-h-screen" ref={ref} id="about">
      <div className="container mx-auto px-4 py-16">
        <h2
          className="text-4xl font-bold mb-8 transition-colors duration-300 text-center align-middle justify-center"
          style={{ color: "var(--foreground)" }}
        >
          About.
        </h2>
        <div className="container mx-auto px-4 py-16 align-middle justify-center">
          <div className='max-w-4xl mx-auto align-middle justify-center'>
            <p className='section-body mb-8 font-dm-sans align-middle justify-center'>{data.aboutParaLine1}</p>
            <p className='section-body font-dm-sans align-middle justify-center'>{data.aboutParaLine2}</p>
          </div>
        </div>
      </div>
    </div>
  );
});

AboutSection.displayName = "AboutSection";

export default AboutSection;
