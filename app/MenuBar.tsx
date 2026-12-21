"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function MenuBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [menuOpen]);

  return (
    <div
      ref={menuRef}
      className="relative z-50"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setMenuOpen(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          setMenuOpen(false);
        }
      }}
    >
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        className="relative z-[60] touch-manipulation w-16 h-16 rounded-2xl backdrop-blur-xl bg-black/75 border border-cyan-400/30 flex flex-col justify-center items-center gap-2 cursor-pointer shadow-[0_0_35px_rgba(34,211,238,0.25)] hover:scale-110 transition-all duration-300"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        <div className="w-8 h-[3px] bg-cyan-300 rounded-full" />
        <div className="w-8 h-[3px] bg-cyan-300 rounded-full" />
        <div className="w-8 h-[3px] bg-cyan-300 rounded-full" />
      </button>

      {/* Dropdown Menu */}
      <div
        className={`absolute top-0 left-0 overflow-hidden transition-all duration-500 ${
          menuOpen
            ? "w-[420px] opacity-100"
            : "w-0 opacity-0 pointer-events-none"
        }`}
      >


        <div
          className="relative ml-24 min-w-[300px] backdrop-blur-2xl bg-black/92 border border-cyan-400/30 rounded-[35px] p-10 shadow-[0_0_80px_rgba(34,211,238,0.4)]"
          inert={!menuOpen}
        >
        
          {/* CLOSE BUTTON */}
        
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            style={{
              position: "absolute",
              top: "10px",
              right: "12px",
              zIndex: 70,
            }}
            className="
              w-11 h-11
              flex items-center justify-center
              rounded-full
              text-cyan-300
              hover:text-white
              hover:bg-cyan-400/15
              hover:rotate-90
              active:scale-90
              transition-all duration-300
              cursor-pointer
              touch-manipulation
            "
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6L18 18" />
              <path d="M18 6L6 18" />
            </svg>
          </button>
          
          
          
          <div className="flex flex-col gap-7 text-2xl">
            <Link
              href="/"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              Team Leader
            </Link>

            <Link
              href="/research"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              Research
            </Link>

            <Link
              href="/publications"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              Publications
            </Link>

            <Link
              href="/facilities"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              Research Facilities
            </Link>

            <Link
              href="/team"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              Team
            </Link>

            <Link
              href="/news"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              News & Gallery
            </Link>

            <Link
              href="/contact"
              className="text-cyan-300 hover:text-white hover:translate-x-3 transition-all duration-300"
            >
              Opportunities & Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
