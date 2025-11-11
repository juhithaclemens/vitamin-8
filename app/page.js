// app/page.js
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Home() {
  const pathname = usePathname();

  // Conditionally apply dark mode class
  const containerClass = clsx("container", {
    "dark-mode": pathname === "/dark-mode",
  });

  return (
    <div className={containerClass}>
      <h1>Next.js Dark/Light Mode Demo</h1>
      <p>Current path: {pathname}</p>

      <div className="button-container">
        <Link href="/dark-mode">
          <button className="dark">Dark-Mode</button>
        </Link>

        <Link href="/light-mode">
          <button className="light">Light-Mode</button>
        </Link>
      </div>
    </div>
  );
}
