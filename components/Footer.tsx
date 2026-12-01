/*
 * File: Footer.tsx
 * Author: Niko Dewit
 * Date: 2026-12-01
 * Description: This component renders the site-wide footer shown at the bottom
 * of every page. It takes no inputs and reads the current year from the system
 * clock so the copyright line never goes out of date. It lays out the IMR
 * company information, contact details and copyright notice in a responsive
 * grid. Its output is a dark footer section that stacks vertically on phones
 * and sits in columns on larger screens.
 */
"use client";

import { useState, useEffect } from "react";

// -- Footer --
export default function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-slate-900 px-6 py-8 text-slate-300">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {/* Company Info */}
        <div>
          <h2 className="mb-2 text-lg font-bold text-white">
            IMR Movie Portal
          </h2>
          <p className="text-sm">
            IMR keeps a searchable catalogue of movies, their casts and release
            years for our team and members.
          </p>
        </div>

        {/* Contact Details */}
        <div>
          <h2 className="mb-2 text-lg font-bold text-white">Contact us</h2>
          <address className="text-sm not-italic">
            <p>123 Example Street, Calgary, AB</p>
            <p>
              Email:{" "}
              <a href="mailto:info@imr-example.com" className="underline">
                info@imr-example.com
              </a>
            </p>
            <p>Phone: (403) 555-0123</p>
          </address>
        </div>
      </div>

      {/* ---- Copyright ---- */}
      <p className="mt-6 border-t border-slate-700 pt-4 text-center text-xs">
        &copy; {year} IMR. All rights reserved.
      </p>
    </footer>
  );
}
