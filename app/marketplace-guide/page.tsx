import type { Metadata } from "next";
import Link from "next/link";

const DOMAIN = "https://devtools.robloxguides.xyz";

export const metadata: Metadata = {
  title: "Creator Store Guide",
  description:
    "Practical advice for finding models, audio, meshes, and animations on the Roblox Creator Store while avoiding copyright strikes, performance regressions, and malicious scripts.",
};

export default function MarketplaceGuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">
        Creator Store Guide
      </h1>

      <p className="text-secondary mb-4">
        The Creator Store (you might remember it as the Toolbox or Marketplace) has millions of
        models, audio, meshes, and plugins. Using them saves days of work. But importing recklessly
        causes the three biggest post-launch disasters: copyright takedowns, slideshow framerates, and
        backdoored games. Here is how to avoid all three.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Finding stuff that will not break later
      </h2>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          Sort by <strong>Recently Updated</strong>, not Most Popular. Popular assets from 2021 are
          often abandoned and break after engine updates.
        </li>
        <li>
          Check the creator&apos;s profile. Multiple well-rated assets with update history? Good sign.
        </li>
        <li>
          Prefer verified or high-reputation creators. Badges and follower counts are not perfect, but
          they filter out throwaway accounts.
        </li>
        <li>
          Read the description. People who document what their asset does, list limitations, and explain
          configuration are worth trusting. People with no description and a sketchy filename are not.
        </li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Copyright: the easy way to lose your game
      </h2>

      <p className="text-secondary mb-4">
        Every asset on the store carries a license. The default lets you use it inside your Roblox
        experiences but does not let you redistribute it. Re-upload someone else&apos;s model as your
        own? That violates UGC policy. Consequences run from asset removal to permanent account termination.
        Don&apos;t test it.
      </p>

      <div className="border border-primary/20 bg-primary/5 rounded-lg p-4 mb-6">
        <p className="text-secondary text-sm">
          <strong className="text-primary">Copyright risk:</strong> Directly impersonating
          or redistributing another creator&apos;s models, audio, or meshes can get your
          game taken down. Always confirm an asset&apos;s license permits commercial use
          before including it in a monetized experience. When in doubt, use only assets
          you created or commissioned.
        </p>
      </div>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Performance: what free models actually cost
      </h2>

      <p className="text-secondary mb-4">
        A single imported model can contain absurd amounts of junk: dozens of unnecessary parts,
        broken scripts, high-resolution meshes designed for screenshots not gameplay. You pay for
        all of it in frame time.
      </p>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          <strong>Triangles kill mobile.</strong> A mesh with 50,000 triangles looks fine on your
          gaming PC. On a phone GPU? Slideshow. Target under 5,000 per mesh for mobile-first games.
        </li>
        <li>
          <strong>Clean up after import.</strong> Free models carry invisible anchor parts, debug
          scripts, placeholder textures. Delete anything the model does not actually need.
        </li>
        <li>
          <strong>Watch draw calls.</strong> Every unique material and mesh generates one. Union
          or combine static meshes, reuse materials across parts.
        </li>
        <li>
          <strong>Compress audio.</strong> The store has lossless files that are tens of megabytes.
          Compress music and ambient sounds to 128-192 kbps. Use mono for spatial audio.
        </li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Security: yes, people put malware in models
      </h2>

      <p className="text-secondary mb-4">
        This catches every beginner. Insert a model and it can contain Scripts or ModuleScripts that
        run immediately on the server. Malicious scripts have deleted entire Workspaces, stolen DataStore
        keys, spammed every player, and injected backdoors. Do not assume good faith.
      </p>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          After inserting any model, expand it in Explorer. Look for Script or ModuleScript children.
          Read every one. If you do not understand a script, delete it.
        </li>
        <li>
          Test imported models on a separate place file or a Team Create session before adding them to
          your live game. Play Solo mode is not a sandbox &mdash; scripts run with full server permissions.
        </li>
        <li>
          Use Studio&apos;s Script Analysis window (View tab) to audit scripts in bulk.
        </li>
        <li>
          Prefer assets that say &quot;No scripts included&quot; or provide open-source code you can
          review externally.
        </li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        When you should build instead of import
      </h2>

      <p className="text-secondary mb-4">
        Simple heuristic: import meshes and audio, but write your own scripts. Third-party code is the
        hardest thing to audit and the most dangerous thing to trust. A gun model from the store is fine.
        The firing logic should be yours. Same goes for UI components, game systems, and anything touching
        player data.
      </p>

      <p className="text-secondary mb-4">
        Need copyable code you can actually read? Grab it from{" "}
        <Link href="/luau-snippets" className="text-primary hover:underline">
          Luau Snippets
        </Link>. For plugins that are maintained and safe, see{" "}
        <Link href="/studio-tips" className="text-primary hover:underline">
          Studio Tips
        </Link>.
      </p>
    </div>
  );
}
