import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 defaults to Turbopack; the Zama relayer-sdk WASM path needs webpack.
  turbopack: {},
  // A stray parent lockfile makes Next infer the wrong workspace root; pin it.
  outputFileTracingRoot: process.cwd(),
  // node-tfhe / node-tkms load raw *.wasm via fs.readFileSync(__dirname + ...).
  // Externalise so Next requires them from node_modules at runtime (paths stay sane).
  serverExternalPackages: ["node-tfhe", "node-tkms", "@zama-fhe/relayer-sdk"],
  async headers() {
    // The relayer-sdk's threaded WASM (SharedArrayBuffer) needs cross-origin
    // isolation. We have no third-party iframes (custom wallet), so the strict
    // pair is fine.
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
        ],
      },
    ];
  },
  webpack: (config) => {
    config.experiments = {
      ...config.experiments,
      asyncWebAssembly: true,
      layers: true,
    };
    config.resolve.fallback = {
      ...config.resolve.fallback,
      // relayer-sdk has node-only `fs` imports guarded at runtime.
      fs: false,
    };
    return config;
  },
};

export default nextConfig;
