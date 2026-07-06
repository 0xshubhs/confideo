import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Confideo — Confidential B2B Invoices on Zama FHEVM",
  description:
    "Confidential B2B invoices with automated, policy-gated compliance. Amounts are encrypted end-to-end; buyers settle in confidential cUSD; an auditor sees the real figure only above a threshold or for flagged counterparties. Built on Zama FHEVM.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
