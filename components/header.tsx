
import Image from "next/image";
import CggLogo from "../public/cgg-logo.webp";
import Link from "next/link";
import MenuIcon from "./menuIcon";

export const menuLinks = [
  { label: "Home", path: "/", key: 0 },
  { label: "Services", path: "/#services", key: 1 },
  { label: "Why Us", path: "/#why-us", key: 2 },
  { label: "Our Story", path: "/#our-story", key: 3 },
  { label: "Contact", path: "/#contact", key: 5 },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#F4F0E8]/85 backdrop-blur-sm border-b border-[#1D1D1D]/10">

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
          {menuLinks.map((item) => (
            <Link
              key={item.key}
              href={item.path}
              className="text-sm font-medium text-[#1D1D1D]/80 hover:text-[#EB5027] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile navigation */}
        <div className="lg:hidden">
          <MenuIcon />
        </div>

      </div>
    </header>
  );
}
