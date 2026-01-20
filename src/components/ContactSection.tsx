"use client";
import React from "react";

export default function ContactSection() {
  return (
    <div className="gsap-fade-in min-h-screen" id="contact">
      <div className="container mx-auto px-4 py-16">
        <h2
          className="text-4xl font-bold mb-8 transition-colors duration-300"
          style={{ color: "var(--foreground)" }}
        >
          Contact.
        </h2>
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-lg mb-8 transition-colors duration-300"
            style={{ color: "var(--foreground-secondary)" }}
          >
            Let&apos;s work together on your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:ambalika2512@gmail.com"
              className="btn-gradient-border bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:scale-105 transition-all duration-300"
            >
              Get In Touch
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient-border bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg hover:scale-105 transition-all duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
