"use client";
import React from 'react';
import { useTheme } from 'next-themes';
import { FlipWords } from './ui/flip-words';
import Image from 'next/image';

export default function HomeScreen() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-hidden transition-colors duration-300 mt-[-50px]">
      <div className="z-10 px-10 flex justify-between items-center">
        <div className="w-3/4">
          <h1 
            className="text-[4.5rem] font-sans tracking-tight transition-colors duration-300"
            style={{ color: 'var(--foreground)' }}
          >
            Hi, I&apos;m Ambalika.
          </h1>
          <p 
            className="text-[4.5rem] font-normal font-sans tracking-tight transition-colors duration-300"
            style={{ color: 'var(--foreground)' }}
          >
            I enjoy <FlipWords
              words={["programming", "coding", "building", "designing"]}
              duration={2000}
              className="italic"
              style={{ 
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', 
                fontSize: '4.6rem', 
                color: isDark ? '#93c5fd' : '#4f46e5'
              }}
            />
          </p>
          <p 
            className="text-md mb-8 w-3/4 transition-colors duration-300"
            style={{ color: 'var(--foreground-secondary)' }}
          >
            Hi there! I&apos;m a passionate developer dedicated to creating innovative
            and user-friendly web applications. With a strong background in modern
            web technologies, I love turning ideas into reality through clean,
            efficient code.
          </p>

          <div className="flex justify-start space-x-4">
            <a
              href="#about"
              className="btn-gradient-border bg-indigo-500 text-white font-bold py-2 px-4 rounded-md hover:scale-105 hover:bg-indigo-600 transition-all duration-300"
            >
              Learn More
            </a>
            <a
              href="#projects"
              className="btn-gradient-border bg-[#ee2b91] hover:bg-[#f472b6] text-white font-bold py-2 px-4 rounded-md hover:scale-105 transition-all duration-300"
            >
              View Projects
            </a>
          </div>

        </div>

        <div 
          className="relative overflow-hidden transition-shadow duration-300"
          style={{
            width: '350px',
            height: '450px',
            boxShadow: isDark 
              ? 'rgb(142 189 243 / 27%) -15px 17px 24px 0px'
              : 'rgb(99 102 241 / 20%) -15px 17px 24px 0px',
            borderRadius: '40px 0px',
          }}
        >
          <Image
            src="/images/profile.png"
            alt="Ambika Sharma"
            fill
            className="object-cover"
          />
        </div>

      </div>
    </div>
  );
}
