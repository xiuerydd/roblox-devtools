import type { Metadata } from "next";
import Link from "next/link";
import { Calculator } from "./Calculator";

const DOMAIN = "https://devtools.robloxguides.xyz";

export const metadata: Metadata = {
  title: "DevEx Calculator",
  description:
    "Estimate your Roblox DevEx payout: enter Robux, apply the $0.0038 exchange rate and 30% marketplace fee to see your estimated USD payout. No login required.",
};

export default function DevExCalculatorPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">
        DevEx Calculator
      </h1>

      <p className="text-secondary mb-4">
        DevEx (Developer Exchange) is how Roblox turns earned Robux into real USD. The current
        rate sits around <code className="font-mono text-sm">1 Robux = $0.0038</code>. Roblox takes
        a 30% marketplace fee off gross earnings before calculating your payout.
      </p>

      <p className="text-secondary mb-4">
        The calculator below gives you a solid estimate. Actual payouts vary a little from rounding
        and payment processor fees. For the official word, check Roblox&apos;s DevEx page.
      </p>

      <Calculator />

      <div className="border border-primary/20 bg-primary/5 rounded-lg p-4 mb-6">
        <p className="text-secondary text-sm">
          <strong className="text-primary">Important:</strong> DevEx submissions are limited
          to once per calendar month. You need identity verification, a valid Tipalti account,
          and a completed tax form on file (W-9 for US residents, W-8BEN for international
          creators). The minimum payout threshold is 30,000 Robux earned.
        </p>
      </div>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Ways to earn withdrawable Robux
      </h2>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          <strong>Game Passes</strong> &mdash; One-time purchases for permanent perks. Price them
          based on actual value, not what you wish you could charge.
        </li>
        <li>
          <strong>Developer Products</strong> &mdash; Repeatable buys like in-game currency or
          consumable power-ups. These often out-earn game passes over time.
        </li>
        <li>
          <strong>Avatar Items &amp; Clothing</strong> &mdash; Shirts, pants, accessories on the
          Marketplace. Requires Premium membership. UGC items need moderation approval first.
        </li>
        <li>
          <strong>Private Servers (VIP Servers)</strong> &mdash; Monthly Robux fee for private
          instances. Price it low enough that friend groups see it as a no-brainer.
        </li>
        <li>
          <strong>Engagement-Based Payouts</strong> &mdash; Roblox pays you a share of Premium
          time based on how long Premium members play your game. No direct sales needed &mdash;
          just build something people stay in.
        </li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        How the 30% fee actually works
      </h2>

      <p className="text-secondary mb-4">
        Every Robux transaction on the platform gets a 30% cut taken out. Sell a game pass for 100
        Robux, you get 70. The DevEx calculator applies this before converting to dollars. This is
        not a DevEx-specific fee &mdash; it applies to all sales, separate from any payment processing
        fees on the cash-out side.
      </p>

      <p className="text-secondary mb-4">
        Say you earn 100,000 Robux from game pass sales:
      </p>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Gross Robux: 100,000 R$</li>
        <li>After 30% fee: 70,000 R$ effectively received</li>
        <li>At $0.0038/R$: approximately $266.00 estimated payout</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        DevEx eligibility checklist
      </h2>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>Roblox account age of at least 30 days</li>
        <li>Verified email address and ID-verified account</li>
        <li>Tipalti account registered with matching legal name</li>
        <li>Tax form submitted (W-9 or W-8BEN)</li>
        <li>Minimum 30,000 earned Robux in your account</li>
        <li>Compliance with Roblox Terms of Use and Community Standards</li>
      </ul>

      <p className="text-secondary mb-4">
        Once you are verified, submit a DevEx request through the Creator Dashboard. Roblox reviews
        each request manually. Payouts usually hit your account 3-5 business days after approval.
      </p>

      <p className="text-secondary mb-4">
        New to monetization? The{" "}
        <Link href="/getting-started" className="text-primary hover:underline">
          Getting Started guide
        </Link>{" "}
        covers the basics. Want players sticking around longer? Check{" "}
        <Link href="/studio-tips" className="text-primary hover:underline">
          Studio Tips
        </Link>{" "}
        for performance habits that keep your game running smooth.
      </p>
    </div>
  );
}
