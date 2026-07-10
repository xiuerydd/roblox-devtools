import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Monetizing Your Roblox Game",
  description:
    "How to monetize your Roblox game: game passes, developer products, Premium Payouts, private servers, and the DevEx cash-out process. Realistic earnings expectations included.",
};

export default function MonetizationPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Monetizing Your Roblox Game</h1>

      <p className="text-secondary mb-4">
        You built a game people play. Now you want it to pay for itself — or maybe fund your
        next project. Roblox gives creators several ways to earn Robux through their experiences.
        The key is picking the right ones for your game type and audience.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Game passes</h2>
      <p className="text-secondary mb-4">
        Game passes are one-time purchases that unlock perks permanently. Double jump, faster
        running speed, a private chat room, extra inventory slots — anything that adds convenience
        or status without breaking the core experience. Roblox handles the transaction; you just
        configure the pass in the Creator Dashboard under <strong>Monetization &rarr; Game Passes</strong>.
      </p>
      <p className="text-secondary mb-4">
        Price game passes between 25 and 399 Robux for the best conversion rate. Higher prices
        sell less often even if the per-sale revenue is larger. You can have up to 20 game passes
        per experience. The first one should be your most compelling offer — something a new player
        would want within their first session.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Developer products</h2>
      <p className="text-secondary mb-4">
        Unlike game passes, developer products can be purchased multiple times. Best for
        consumables: in-game currency packs, booster bundles, crates, temporary power-ups,
        or any item the player might buy again. Roblox takes a 30% cut on every transaction,
        which is the industry standard for digital storefronts. Use the{" "}
        <Link href="/devex-calculator" className="text-primary hover:underline">DevEx calculator</Link>
        to see what your Robux revenue looks like after fees and cash-out.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Premium Payouts</h2>
      <p className="text-secondary mb-4">
        When Premium subscribers play your game, you earn a share of their subscription revenue.
        The payout is based on engagement time — the more time Premium members spend in your game,
        the more you earn. It is not a huge amount per player, but it adds up across a large player
        base. You do not need to configure anything; Premium Payouts are automatic once your game
        is public.
      </p>
      <p className="text-secondary mb-4">
        The actual rate fluctuates each month based on the total Premium payout pool divided by
        total engagement across all eligible experiences. As a rough guide, 1,000 hours of Premium
        playtime might earn somewhere between $5 and $20 in Robux. Not life-changing, but a solid
        bonus on top of direct sales.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Private servers</h2>
      <p className="text-secondary mb-4">
        Let players rent a private instance of your game for a recurring Robux fee. Popular for
        grinding-heavy games where public servers are crowded or competitive. Set the price in the
        Creator Dashboard under <strong>Monetization &rarr; Private Servers</strong>. Typical prices
        range from 10 to 100 Robux per month. Not every game benefits from private servers, but
        for genres like simulator games or competitive PvP, they are a steady revenue stream.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Ads and sponsorships</h2>
      <p className="text-secondary mb-4">
        Beyond in-game purchases, Roblox offers a native ad platform. You can run sponsored
        experiences (promote your game in search results) or sponsor in-game items from the
        Creator Store. Larger games also attract external brand partnerships, but that is rare
        for indie developers. If you are starting, focus on game passes and developer products
        before worrying about advertising.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Cashing out through DevEx</h2>
      <p className="text-secondary mb-4">
        Robux in your account is not real money until you cash out through the Developer Exchange
        (DevEx). The minimum payout is 100,000 Robux (about $350 after fees), and you need identity
        verification and a tax form on file. The <Link href="/devex-calculator" className="text-primary hover:underline">DevEx calculator</Link> shows
        your expected take-home after the 30% marketplace fee and Exchange rate conversion. Most
        creators treat Robux earnings as game development reinvestment money rather than income,
        especially early on.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Setting realistic expectations</h2>
      <p className="text-secondary mb-4">
        Most Roblox games earn very little. The top 1% of experiences capture the vast majority of
        player spending. Treat monetization as a way to make your hobby self-sustaining, not a
        get-rich-quick path. If you build a game people love and keep updating it, the revenue
        follows. If you build for the payout first, players can tell and they will not stick around.
        See the <Link href="/publishing" className="text-primary hover:underline">publishing guide</Link> for tips on growing your player base after launch.
      </p>
    </div>
  );
}
