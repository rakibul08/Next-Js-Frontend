"use client";

import React, { useState } from "react";
import Container from "../(components)/Container";
import Flex from "../(components)/Flex";
import Image from "next/image";
import logu from "../../public/Vector.png";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "../(components)/Button";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Sermon", href: "/sermon" },
  { label: "Blog", href: "/blog" },
];

function normalizePath(path) {
  if (!path || path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

const Header = () => {
  const pathname = normalizePath(usePathname());
  const [pendingNav, setPendingNav] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const activePath =
    pendingNav && pendingNav.origin === pathname ? pendingNav.target : pathname;

  const handleLinkClick = (href) => {
    if (href !== pathname) {
      setPendingNav({ target: href, origin: pathname });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="py-5 sm:py-6 bg-[#0D0D0D] relative z-30">
      <Container>
        <Flex className="gap-4">
          <div className="flex items-center md:gap-x-10 lg:gap-x-16 xl:gap-x-25">
            <Link
              href="/"
              onClick={() => handleLinkClick("/")}
              className="shrink-0"
              aria-label="Go to home page"
            >
              <Image
                src={logu}
                alt="logu"
                height={300}
                width={150}
                className="h-auto w-28 sm:w-36 md:w-[150px]"
                priority
              />
            </Link>

            <ul className="hidden md:flex items-center md:gap-x-7 lg:gap-x-12">
              {NAV_ITEMS.map((item) => {
                const isActive = activePath === item.href;
                return (
                  <li key={item.href} className="text-base font-normal">
                    <Link
                      href={item.href}
                      onClick={() => handleLinkClick(item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative py-1 transition-colors duration-200 whitespace-nowrap after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-[#FFD2A4] after:rounded-full after:transition-all after:duration-300 ${
                        isActive
                          ? "text-[#FFD2A4] after:w-full"
                          : "text-[#FFFFFF] hover:text-[#FFD2A4] after:w-0 hover:after:w-full"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="hidden md:block shrink-0">
            <Button btn="Contact us" />
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#FFFFFF] hover:text-[#FFD2A4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD2A4] transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </Flex>

        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-3"
          >
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activePath === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => handleLinkClick(item.href)}
                      aria-current={isActive ? "page" : undefined}
                      className={`block px-3 py-2.5 rounded-xl text-base font-normal transition-colors duration-200 ${
                        isActive
                          ? "text-[#FFD2A4] bg-white/10 border-l-2 border-[#FFD2A4]"
                          : "text-[#FFFFFF] hover:text-[#FFD2A4] hover:bg-white/5"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="pt-2">
              <Button btn="Contact us" className="w-full" />
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
};

export default Header;
