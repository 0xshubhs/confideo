// Chain + contract configuration. Addresses come from `.env` (see .env.example), populated after
// `npx hardhat deploy --network sepolia`.

export const CHAIN_ID = Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? 11155111);
export const CHAIN_ID_HEX = "0x" + CHAIN_ID.toString(16);

// Deployed on Ethereum Sepolia (wired in code — no .env required; env still overrides if set).
export const ADDRESSES = {
  registry: (process.env.NEXT_PUBLIC_ATTESTATION_REGISTRY ?? "0xf143319ed00113cfA52c1D396018e57E51C990cc") as string,
  token: (process.env.NEXT_PUBLIC_TOKEN ?? "0x4FCC322661295fA3BaE67b4E1eABade92e656306") as string,
  invoiceRegistry: (process.env.NEXT_PUBLIC_INVOICE_REGISTRY ?? "0x1325174d1D4685D6D377cC22e513dE174D72EB0B") as string,
};

export function addressesConfigured(): boolean {
  const ok = (a: string) => /^0x[0-9a-fA-F]{40}$/.test(a) && a !== "0x0000000000000000000000000000000000000000";
  return ok(ADDRESSES.registry) && ok(ADDRESSES.token) && ok(ADDRESSES.invoiceRegistry);
}

// Used to add Sepolia to the wallet if missing.
export const SEPOLIA_PARAMS = {
  chainId: "0xaa36a7",
  chainName: "Sepolia",
  nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: ["https://ethereum-sepolia-rpc.publicnode.com"],
  blockExplorerUrls: ["https://sepolia.etherscan.io"],
};

export const EXPLORER = "https://sepolia.etherscan.io";
