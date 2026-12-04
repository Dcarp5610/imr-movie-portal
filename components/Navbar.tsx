/*
 * File: Navbar.tsx
 * Author: Niko Dewit, Douglas Dickens
 * Date: 2026-12-01
 * Description: This component renders the site-wide navigation bar shown at the
 * top of every page. It takes no inputs and uses a fixed list of links defined
 * in the file. It maps over the list to build the link elements and tracks
 * whether the mobile menu is open using a state variable. Its output is a
 * responsive navbar with the IMR logo, page links, and a reserved spot where
 * the login/logout button will be added by another team member.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import useUser from "@/hooks/useUser";
import AuthButton from "./AuthButton";

// -- Static Link data --
const links = [
  { href: "/", label: "Movies" },
];

export default function Navbar() {
  const { isAdmin } = useUser();
  const visibleLinks = isAdmin
    ? [...links, { href: "/activity", label: "Activity" }]
    : links;

  // -- Mobile menu state --
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // -- Render --
  return (
    <nav className="flex flex-wrap items-center justify-between bg-slate-900 px-6 py-3 text-white">
      <Link href="/" className="text-xl font-bold">
        IMR Movies
      </Link>

      <button
        className="text-2xl md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        ☰
      </button>
      <ul
        className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-3 pt-3 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}
      >
        {visibleLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="hover:underline"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <AuthButton />
    </nav>
  );
}
