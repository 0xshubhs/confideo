"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useWallet } from "@/wallet";
import { ActionButton, AddressTag, Banner, Card, Pill } from "@/components/ui";
import { ADDRESSES, addressesConfigured } from "@/config";
import { shortAddr } from "@/lib/format";
import CreateInvoicePanel from "@/panels/CreateInvoice";
import MyInvoicesPanel from "@/panels/MyInvoices";
import AuditorPanel from "@/panels/Auditor";
import AdminPanel from "@/panels/Admin";

/* ---- Line icons (18×18, stroke = currentColor) ---- */
const S = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
const InvoiceIcon = () => (
  <svg {...S}><path d="M6 2h9l3 3v17l-2.2-1.3L13.6 22 12 20.7 10.4 22 8.2 20.7 6 22V2Z" /><path d="M9 8h6M9 12h6M9 16h4" /></svg>
);
const FilesIcon = () => (
  <svg {...S}><path d="M8 3h8l4 4v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M4 7v13a2 2 0 0 0 2 2h10" opacity="0.5" /><path d="M15 3v4h4" /></svg>
);
const ChartIcon = () => (
  <svg {...S}><path d="M3 3v18h18" /><rect x="7" y="12" width="3" height="6" rx="0.6" /><rect x="12.5" y="8" width="3" height="10" rx="0.6" /><rect x="18" y="5" width="3" height="13" rx="0.6" /></svg>
);
const SlidersIcon = () => (
  <svg {...S}><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" /><circle cx="4" cy="12" r="2" /><circle cx="12" cy="6" r="2" /><circle cx="20" cy="14" r="2" /></svg>
);

const TABS = [
  { id: "create", label: "Create Invoice", sub: "Encrypted amount", icon: <InvoiceIcon />, el: <CreateInvoicePanel /> },
  { id: "mine", label: "My Invoices", sub: "Raise · settle", icon: <FilesIcon />, el: <MyInvoicesPanel /> },
  { id: "auditor", label: "Auditor", sub: "Policy disclosure", icon: <ChartIcon />, el: <AuditorPanel /> },
  { id: "admin", label: "Admin", sub: "Watchlist · fees", icon: <SlidersIcon />, el: <AdminPanel /> },
];

function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[10px] border border-border-strong bg-surface-2 text-accent"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
        <rect x="9.4" y="9.5" width="5.2" height="4.5" rx="1" fill="var(--color-background)" />
        <path d="M10.6 9.5V8.4a1.4 1.4 0 0 1 2.8 0v1.1" />
      </svg>
    </span>
  );
}

export default function Page() {
  const { address, hasWallet, rightNetwork, connecting, error, connect, switchNetwork } = useWallet();
  const [tab, setTab] = useState(TABS[0].id);
  const active = TABS.find((t) => t.id === tab) ?? TABS[0];

  if (!address) {
    return <Landing hasWallet={hasWallet} connecting={connecting} connect={connect} error={error} />;
  }

  if (!rightNetwork) {
    return (
      <Centered>
        <Card title="Wrong network" subtitle="Confideo runs on Ethereum Sepolia, where Zama's FHEVM coprocessor lives." accent>
          <ActionButton onClick={switchNetwork} pendingLabel="Switching…">
            Switch to Ethereum Sepolia
          </ActionButton>
        </Card>
      </Centered>
    );
  }

  return (
    <div className="relative z-[1] mx-auto grid min-h-screen w-full max-w-[1240px] grid-cols-1 md:grid-cols-[264px_1fr]">
      <aside className="flex flex-col gap-6 border-b border-border px-5 py-5 md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r md:py-7">
        <div className="flex items-center gap-3">
          <BrandMark />
          <div>
            <div className="text-[17px] font-semibold leading-none tracking-[-0.02em]">Confideo</div>
            <div className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">Confidential invoices</div>
          </div>
        </div>

        <nav className="flex gap-1.5 overflow-x-auto md:flex-col md:overflow-visible">
          {TABS.map((t) => (
            <button key={t.id} data-active={t.id === tab} onClick={() => setTab(t.id)} className="nav-item shrink-0 md:shrink">
              <span className="nav-ico">{t.icon}</span>
              <span className="flex flex-col leading-tight">
                <span>{t.label}</span>
                <span className="nav-label-sub hidden md:block">{t.sub}</span>
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-auto hidden flex-col gap-3 md:flex">
          <div className="flex flex-wrap items-center gap-2">
            <Pill tone="good">Ethereum Sepolia</Pill>
            <Pill>{shortAddr(address)}</Pill>
          </div>
          <div className="flex flex-col gap-2 rounded-[12px] border border-border bg-surface/60 p-3">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">Contracts</span>
            <AddressTag value={ADDRESSES.invoiceRegistry} label="Invoices" />
            <AddressTag value={ADDRESSES.token} label="cUSD" />
            <AddressTag value={ADDRESSES.registry} label="Registry" />
          </div>
        </div>
      </aside>

      <main className="px-5 py-6 md:px-10 md:py-9">
        <div className="mx-auto w-full max-w-[860px]">
          <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="hero-eyebrow mb-3">{active.sub}</span>
              <h1 className="text-[26px] font-semibold tracking-[-0.02em]">{active.label}</h1>
            </div>
            <div className="flex items-center gap-2 md:hidden">
              <Pill tone="good">Sepolia</Pill>
              <Pill>{shortAddr(address)}</Pill>
            </div>
          </header>

          {!addressesConfigured() && (
            <Banner kind="info">
              Contract addresses are not configured. Set them in <code>.env</code> (see <code>.env.example</code>).
            </Banner>
          )}
          {error && <Banner kind="error">{error}</Banner>}

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              {active.el}
            </motion.div>
          </AnimatePresence>

          <footer className="help mt-12 border-t border-border pt-6">
            Invoice amounts are encrypted with Zama FHEVM. Counterparty addresses, the transaction graph, and timing remain
            public on-chain — only the values are private.
          </footer>
        </div>
      </main>
    </div>
  );
}

function Centered({ children }: { children: ReactNode }) {
  return <div className="relative z-[1] mx-auto flex min-h-screen max-w-[560px] items-center justify-center px-5">{children}</div>;
}

function Landing({
  hasWallet,
  connecting,
  connect,
  error,
}: {
  hasWallet: boolean;
  connecting: boolean;
  connect: () => Promise<void>;
  error: string | null;
}) {
  void connecting;
  return (
    <div className="relative z-[1] mx-auto max-w-[1080px] px-6">
      <header className="flex items-center justify-between py-6">
        <div className="flex items-center gap-3">
          <BrandMark size={38} />
          <div>
            <div className="text-[19px] font-semibold leading-none tracking-[-0.02em]">Confideo</div>
            <div className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">Confidential B2B invoices · Zama FHEVM</div>
          </div>
        </div>
        {hasWallet && (
          <ActionButton onClick={connect} pendingLabel="Connecting…">
            Connect Wallet
          </ActionButton>
        )}
      </header>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="px-2 pb-10 pt-[68px] text-center"
      >
        <span className="hero-eyebrow">Confidential B2B invoices · disclose by policy</span>
        <h1 className="hero-title my-[18px] text-[clamp(2.6rem,6vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Invoice <em>confidentially.</em>
          <br />
          Settle privately.
        </h1>
        <p className="mx-auto mb-8 max-w-[660px] text-[16.5px] leading-[1.6] text-muted-foreground">
          Confideo lets suppliers raise B2B invoices where the amount is encrypted end-to-end. Buyers settle in confidential
          cUSD; an auditor sees the real figure only when policy says so — above a threshold, or for flagged counterparties.
        </p>
        {hasWallet ? (
          <ActionButton onClick={connect} pendingLabel="Connecting…">
            <span className="btn-lg">Connect Wallet</span>
          </ActionButton>
        ) : (
          <div className="mx-auto max-w-[440px]">
            <Banner kind="error">No Ethereum wallet detected. Install MetaMask to continue.</Banner>
          </div>
        )}
        {error && (
          <div className="mx-auto mt-4 max-w-[440px]">
            <Banner kind="error">{error}</Banner>
          </div>
        )}
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto mb-16 grid max-w-[940px] grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4 text-left"
      >
        <Card title="Encrypted invoice amounts">Amounts are euint64 ciphertexts. Etherscan shows the invoice exists, never what it&apos;s worth.</Card>
        <Card title="Buyers settle confidentially">The buyer approves the registry once, then pays — confidential cUSD moves from buyer to supplier privately.</Card>
        <Card title="Auditor auto-disclosure">A settled invoice is disclosed to the auditor only above the threshold or for a flagged counterparty — otherwise an encrypted 0.</Card>
      </motion.div>
    </div>
  );
}
