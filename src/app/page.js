"use client";
import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HomeScreen from '../components/HomeScreen';
import Navbar from '../components/navbar';
import WorkSection from '../components/WorkSection';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';
import data from '../data/portfolio.json';
import { BackgroundBeams } from '../components/ui/background-beams';
import "../styles/globals.css";

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const heroRef = useRef(null);
  const workRef = useRef(null);
  const aboutRef = useRef(null);

  const handleWorkScroll = () => {
    workRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAboutScroll = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useGSAP(() => {
    // Scroll animations for sections with gsap-fade-in class
    gsap.utils.toArray('.gsap-fade-in').forEach((element) => {
      // Set initial state to hidden
      gsap.set(element, { opacity: 0, y: 50, visibility: 'visible' });

      gsap.fromTo(
        element,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          onStart: () => {
            element.classList.add('gsap-revealed');
          },
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Hero section entrance animation
    const heroElements = heroRef.current?.querySelectorAll('h1, p, a, .profile-image');
    if (heroElements) {
      gsap.fromTo(
        heroElements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        }
      );
    }

    // Liquid cursor effect
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className={`relative min-h-screen transition-colors duration-300 ${data.showCursor ? 'cursor-none' : ''}`} style={{ backgroundColor: 'var(--background)' }}>
      {/* Fixed background beams covering the entire page */}
      <BackgroundBeams className="fixed inset-0 z-0 pointer-events-none" />

      <div className="relative z-10">
        <div ref={heroRef}>
          <Navbar
            handleWorkScroll={handleWorkScroll}
            handleAboutScroll={handleAboutScroll}
          />
          <HomeScreen />
        </div>

        <WorkSection ref={workRef} />
        <AboutSection ref={aboutRef} />
        <ContactSection />
      </div>
    </div>
  );
}
