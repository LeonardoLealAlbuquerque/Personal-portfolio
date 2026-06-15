"use client";

import Link from "next/link";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "SOBRE", href: "#about" },
    { label: "SKILLS", href: "#skills" },
    { label: "PROJETOS", href: "#projects" },
    { label: "CONTATO", href: "#contact" },
  ];

  return (
    <header
      className="
        fixed top-0 left-0 w-full z-50
        bg-black/30
        backdrop-blur-3xl
        border-b border-white/5
      "
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between">
          <Link
            href="/"
            className="
              text-2xl font-bold
              hover:text-(--main-color)
              transition-colors duration-300
            "
          >
            Leonardo Leal
          </Link>
          <nav className="hidden md:flex items-center gap-2 font-bold">

            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="
                  px-4 py-2 rounded-lg
                  transition-all duration-300
                  hover:text-(--main-color)
                  hover:bg-white/5
                "
              >
                {link.label}
              </Link>
            ))}

          </nav>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="
              md:hidden
              flex items-center justify-center
              size-11 rounded-xl
              border border-white/10
              bg-white/5
              backdrop-blur-xl
              transition-all duration-300
              hover:border-(--main-color)
              hover:text-(--main-color)
            "
          >
            {isOpen ? (
              <HiX size={26} />
            ) : (
              <HiMenu size={26} />
            )}
          </button>

        </div>
      </div>
      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all duration-500

          ${isOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
          }
        `}
      >
        <nav
          className="
            flex flex-col
            px-4 pb-4 gap-2

            bg-black/40
            backdrop-blur-3xl
            border-t border-white/5
          "
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
                px-4 py-3 rounded-xl
                font-semibold
                transition-all duration-300
                hover:bg-white/5
                hover:text-(--main-color)
              "
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}