import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Publishing Your Roblox Game — Step by Step",
  description:
    "Step-by-step guide to publishing a Roblox game: place setup, privacy settings, permissions, thumbnails, description, social links, and going public.",
};

export default function PublishingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Publishing Your Roblox Game — Step by Step</h1>

      <p className="text-secondary mb-4">
        You built something in Studio. Now you want other people to play it. Publishing on Roblox
        is straightforward, but a few settings make the difference between a ghost town and actual
        players showing up. Here is the full process from &ldquo;Save&rdquo; to &ldquo;Public.&rdquo;
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Before you publish</h2>
      <p className="text-secondary mb-4">
        A few things to handle before making the game live. Skipping these means scrambling to fix
        them after people are already playing.
      </p>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Test thoroughly.</strong> Run through every mechanic. Play with <code className="font-mono text-sm">Shift+F5</code> (multi-client) to catch replication bugs. Nothing kills early retention faster than a game-breaking bug in the first five minutes.</li>
        <li><strong>Name and description.</strong> Keep the name short and descriptive. The description should explain what the game is in two sentences, then list notable features. No walls of text — players scan, they do not read.</li>
        <li><strong>An icon.</strong> A 512x512 PNG thumbnail. This is the first thing people see in the game browser. If it looks generic or low-effort, they scroll past.</li>
        <li><strong>Age rating and devices.</strong> Roblox asks you to set an age recommendation and pick which devices (computer, phone, tablet, console) your game supports. Be honest — misleading the age rating can get the game taken down.</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Publishing the first time</h2>
      <p className="text-secondary mb-4">
        In Studio, go to <strong>File &rarr; Publish to Roblox (or Publish to Roblox As&hellip;)</strong>.
        If you have not published this place before, it asks you to create a new experience. Give it
        a name, set the initial privacy to <strong>Private</strong> — you do not want it public
        before you have configured everything.
      </p>
      <p className="text-secondary mb-4">
        Once created, Studio uploads the place file. The first upload takes longer because it uploads
        everything from scratch. Subsequent publishes only upload changed assets and scripts, so they
        are much faster.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Configuring the experience page</h2>
      <p className="text-secondary mb-4">
        Open the Creator Dashboard (<strong>create.roblox.com</strong>) and find your experience.
        The configuration page has several sections worth tuning:
      </p>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Basic Info</strong> — Update the description, set the genre, add a short tagline.</li>
        <li><strong>Thumbnails</strong> — Upload multiple thumbnail images. You get several slots; use them. Good thumbnails show gameplay action, not logos. See our <Link href="/marketplace-guide" className="text-primary hover:underline">Creator Store guide</Link> for thumbnail design tips.</li>
        <li><strong>Permissions</strong> — Set who can play (Everyone, Friends, or Private), who can edit the place, and whether the game appears in search results.</li>
        <li><strong>Social Links</strong> — Add links to your Discord, Twitter, YouTube, or group. These appear on the game page and make it easy for players to follow updates.</li>
        <li><strong>Monetization</strong> — Configure game passes, developer products, and Premium Payouts. Covered in depth on the <Link href="/monetization" className="text-primary hover:underline">monetization page</Link>.</li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Going public</h2>
      <p className="text-secondary mb-4">
        When everything looks right, flip the privacy setting from Private to Public. Your game
        appears in search results and on your profile immediately. Roblox also sends it through a
        moderation review within a few hours. If it violates any rules, it gets taken down with
        a notice explaining why. Common moderation issues: inappropriate audio uploads, misleading
        thumbnails, broken mechanics that crash the client.
      </p>
      <p className="text-secondary mb-4">
        After going public, publish updates through Studio as normal. Each publish updates the live
        place without resetting player data or game settings. Use <strong>File &rarr; Publish to
        Roblox</strong> for standard updates or <strong>Publish to Roblox As&hellip;</strong> to
        create a new experience copy.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">After launch</h2>
      <p className="text-secondary mb-4">
        Publishing is not the finish line. Watch the Analytics tab on the Creator Dashboard — visit
        counts, playtime, retention charts, and revenue data. Player feedback in the comments and on
        Discord tells you what to fix next. Iterate fast in the first two weeks; that is when the
        algorithm is deciding whether to promote your game or bury it. Use the{" "}
        <Link href="/studio-tips" className="text-primary hover:underline">Studio Tips</Link> for efficient iteration workflows.
      </p>
    </div>
  );
}
