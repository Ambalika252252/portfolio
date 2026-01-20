"use client";
import { Popover } from "@headlessui/react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Button from "./Button";

import data from "../data/portfolio.json";
import Image from "next/image";

interface NavbarProps {
  handleWorkScroll?: () => void | undefined;
  handleAboutScroll?: () => void | undefined;
  isBlog?: boolean;
}

export default function Navbar({
  handleWorkScroll = () => {return;},
  handleAboutScroll = () => {return;},
  isBlog = false,
}: NavbarProps) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const { name, showBlog, showResume } = data;

  useEffect(() => {
    setMounted(true);
  }, []);

  function renderThemeChanger() {
    if (!mounted) return null;
    const currentTheme =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;

    const iconColor = currentTheme === "dark" ? "#ffffff" : "#1a1a1a";

    return (
      <Button onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}>
        {currentTheme === "dark" ? (
          // Moon icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke={iconColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        ) : (
          // Sun icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke={iconColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          >
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        )}
      </Button>
    );
  }

  return (
    <>
      {/* Mobile Header - visible only on small screens */}
      <Popover className="block md:hidden px-2 mt-2 sticky top-4 z-50">
        {({ open }) => (
          <>
            <div
              className="flex items-center justify-between p-2 mx-auto rounded-lg backdrop-blur-md border transition-colors duration-300"
              style={{
                backgroundColor: "var(--navbar-bg)",
                borderColor: "var(--navbar-border)",
              }}
            >
              <h1
                onClick={() => router.push("/")}
                className="text-xl font-bold p-2 cursor-pointer transition-colors duration-300"
                style={{ color: "var(--foreground)" }}
              >
                &lt;/AS&gt;
              </h1>

              <div className="flex items-center gap-2">
                {data.darkMode && renderThemeChanger()}

                <Popover.Button className="p-2 rounded-lg hover:opacity-70 transition-all">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--foreground)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300"
                    style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
                  >
                    {!open ? (
                      <>
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                      </>
                    ) : (
                      <>
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </>
                    )}
                  </svg>
                </Popover.Button>
              </div>
            </div>
            <Popover.Panel
              className="absolute right-2 left-2 z-50 mt-2 p-4 rounded-lg backdrop-blur-md border shadow-xl transition-colors duration-300"
              style={{
                backgroundColor: "var(--card-bg)",
                borderColor: "var(--card-border)",
              }}
            >
              {!isBlog ? (
                <div className="grid grid-cols-1 gap-1">
                  <Button onClick={handleWorkScroll}>Work</Button>
                  <Button onClick={handleAboutScroll}>About</Button>
                  {showBlog && (
                    <Button onClick={() => router.push("/blog")}>Blog</Button>
                  )}
                  {showResume && (
                    <Button
                      onClick={() => window.open("mailto:ambalika2512@gmail.com")}
                    >
                      Resume
                    </Button>
                  )}
                  <Button
                    onClick={() => window.open("mailto:ambalika2512@gmail.com")}
                  >
                    Contact
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-1">
                  <Button onClick={() => router.push("/")}>Home</Button>
                  {showBlog && (
                    <Button onClick={() => router.push("/blog")}>Blog</Button>
                  )}
                  {showResume && (
                    <Button onClick={() => router.push("/resume")}>
                      Resume
                    </Button>
                  )}
                  <Button
                    onClick={() => window.open("mailto:ambalika2512@gmail.com")}
                  >
                    Contact
                  </Button>
                </div>
              )}
            </Popover.Panel>
          </>
        )}
      </Popover>

      {/* Desktop Header - hidden on mobile, visible on md screens and up */}
      <div
        className="hidden md:flex mt-10 flex-row items-center justify-between sticky top-4 z-50 mx-auto px-12 py-3 max-w-7xl rounded-lg backdrop-blur-md border transition-colors duration-300 shadow-xl shadow-[10_0_10px_0_rgba(255,255,255,0.5)] shadow-purple-200"
        style={{
          backgroundColor: "var(--navbar-bg)",
          borderColor: "var(--navbar-border)",
        }}
      >
        <h1
          onClick={() => router.push("/")}
          className="text-2xl font-bold cursor-pointer transition-colors duration-300"
          style={{ color: "var(--foreground)" }}
        >
          &lt;/AS&gt;
        </h1>
        {!isBlog ? (
          <div className="flex items-center">
            <Button onClick={handleWorkScroll}>Work</Button>
            <Button onClick={handleAboutScroll}>About</Button>
            {showBlog && (
              <Button onClick={() => router.push("/blog")}>Blog</Button>
            )}
            {showResume && (
              <Button onClick={() => router.push("/resume")}>
                Resume
              </Button>
            )}
            <Button onClick={() => window.open("mailto:ambalika2512@gmail.com")}>
              Contact
            </Button>
            {data.darkMode && renderThemeChanger()}
          </div>
        ) : (
          <div className="flex items-center">
            <Button onClick={() => router.push("/")}>Home</Button>
            {showBlog && (
              <Button onClick={() => router.push("/blog")}>Blog</Button>
            )}
            {showResume && (
              <Button onClick={() => router.push("/resume")}>
                Resume
              </Button>
            )}
            <Button onClick={() => window.open("mailto:ambalika2512@gmail.com")}>
              Contact
            </Button>
            {data.darkMode && renderThemeChanger()}
          </div>
        )}
      </div>
    </>
  );
}
