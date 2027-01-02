'use client'

import Image from "next/image";
import CggLogo from "../public/cgg-logo.webp";
import Link from "next/link";
import MenuIcon from "./menuIcon";
import { useEffect, useState } from "react";

export const menuLinks = [
  { label: "Home", path: "/", key: 0 },
  { label: "Services", path: "/#services", key: 1 },
  { label: "Why Us", path: "/#why-us", key: 2 },
  { label: "Our Story", path: "/#our-story", key: 3 },
  { label: "Contact", path: "/#contact", key: 5 },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -70% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-white/85 backdrop-blur-sm border-b border-[#1D1D1D]/10">

      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" aria-label="Common Good Governance home">
          <Image
            src={CggLogo}
            width={220}
            height={80}
            alt="Common Good Governance"
            priority
            className="w-[180px] md:w-[210px] h-auto"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {menuLinks.map((item) => {
            const sectionId = item.path.split("#")[1];

            return (
              
              <Link
                key={item.key}
                href={item.path}
                className={`text-sm tracking-wide transition-colors duration-500 hover:underline ${
                  activeSection === sectionId
                    ? "text-green-600"
                    : "text-[#1D1D1D]/80 "
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile navigation */}
        <div className="lg:hidden">
          <MenuIcon />
        </div>

      </div>
    </header>
  );
}