import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Do Data Centers Really Use That Much Water? — The Real Numbers",
  description:
    "U.S. data centers consumed 17.4 billion gallons of water directly in 2023 (228.8B including power generation) — vs 43,070B for crop irrigation. A sourced breakdown of withdrawal vs consumption, direct vs indirect, and why the viral comparison charts get the accounting wrong.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
