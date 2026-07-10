import type { Metadata } from "next";
import Link from "next/link";

const DOMAIN = "https://devtools.robloxguides.xyz";

export const metadata: Metadata = {
  title: "Roblox Dev Tools — Guides and Utilities for Creators",
  description:
    "Development tools and guides for Roblox creators: Luau code snippets, the DevEx payout calculator, Studio efficiency tips, and a Creator Store guide. Static, no login required, free.",
};

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">
        Roblox Dev Tools
      </h1>

      <p className="text-secondary mb-4">
        <strong>Unofficial</strong> &middot; Not affiliated with Roblox Corporation &middot; Content is compiled from
        public documentation and community experience for learning reference only.
      </p>

      <p className="text-secondary mb-4">
        You will not find a login wall or a paywall here. Just the tools and code snippets that Roblox
        creators actually reach for. Whether you&apos;re poking around Studio for the first time or shipping
        your fifth game, there&apos;s something here to make your workflow faster.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        What you will find
      </h2>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">
          <Link href="/luau-snippets" className="text-primary hover:underline">
            Luau Snippets
          </Link>
        </div>
        <p className="text-secondary text-sm mt-1">
          Ready-to-copy Luau code for DataStore saving, Tween animations, raycasting, remote events,
          and more. Each snippet explains what it does and where to use it.
        </p>
      </div>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">
          <Link href="/devex-calculator" className="text-primary hover:underline">
            DevEx Calculator
          </Link>
        </div>
        <p className="text-secondary text-sm mt-1">
          Estimate your Robux-to-USD payout using the current DevEx exchange rate. Includes
          the 30% marketplace fee deduction, monthly payout minimums, and tax form requirements.
        </p>
      </div>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">
          <Link href="/studio-tips" className="text-primary hover:underline">
            Studio Tips
          </Link>
        </div>
        <p className="text-secondary text-sm mt-1">
          Keyboard shortcuts, recommended plugins, Agentic Studio workflows, and performance
          habits that shorten the plan-build-test loop.
        </p>
      </div>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">
          <Link href="/marketplace-guide" className="text-primary hover:underline">
            Creator Store Guide
          </Link>
        </div>
        <p className="text-secondary text-sm mt-1">
          Practical advice for finding models, audio, and meshes on the Creator Store while
          avoiding copyright strikes, performance regressions, and malicious scripts.
        </p>
      </div>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">
          <Link href="/getting-started" className="text-primary hover:underline">
            Getting Started
          </Link>
        </div>
        <p className="text-secondary text-sm mt-1">
          A step-by-step walkthrough from installing Roblox Studio to publishing your first
          playable prototype in half a day.
        </p>
      </div>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Who actually uses this?
      </h2>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>People who literally just downloaded Studio and want a clear on-ramp</li>
        <li>Intermediate creators trying to monetize through game passes and DevEx</li>
        <li>Veterans sick of digging through forums for the same five snippets</li>
        <li>Solo devs who want a quick DevEx estimate without opening a spreadsheet</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Keeping things current
      </h2>

      <p className="text-secondary mb-4">
        Roblox updates Creator Hub and Studio constantly through 2026 (Agentic mode, MCP server support, the works).
        We revise scripts and numbers as the platform shifts. But the real source of truth? Roblox&apos;s own docs at{" "}
        <Link
          href="https://create.roblox.com/docs"
          className="text-primary hover:underline"
        >
          create.roblox.com
        </Link>
        . That is where you go when things do not match.
      </p>

      <p className="text-secondary mb-4">
        Need something else? Check out{" "}
        <Link href="https://codes.robloxguides.xyz" className="text-primary hover:underline">
          codes.robloxguides.xyz
        </Link>{" "}
        for active game codes.
      </p>
    </div>
  );
}
