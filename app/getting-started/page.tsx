import type { Metadata } from "next";
import Link from "next/link";

const DOMAIN = "https://devtools.robloxguides.xyz";

export const metadata: Metadata = {
  title: "Getting Started with Roblox Studio",
  description:
    "A step-by-step guide to Roblox Studio for beginners: install Studio, pick a template, place parts, write your first Luau script, test, and publish your first experience.",
};

export default function GettingStartedPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">
        Getting Started
      </h1>

      <p className="text-secondary mb-4">
        First time in Roblox Studio? Yeah, it is a lot. Dozens of panels, buttons everywhere, half
        the screen is stuff you did not ask for. You do not need to learn all of it today. Follow
        these steps and you will have a playable prototype in half a day. Zero coding experience required.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        1. Get Studio installed and sign in
      </h2>

      <p className="text-secondary mb-4">
        Head to{" "}
        <Link
          href="https://create.roblox.com"
          className="text-primary hover:underline"
        >
          create.roblox.com
        </Link>{" "}
        and grab Roblox Studio. Sign in with your Roblox account. One catch: your account needs age
        verification to publish. If you are thinking about DevEx later, get your email and ID verified
        now. You will thank yourself when you hit that payout threshold and are not stuck waiting.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        2. Pick a template (go blank)
      </h2>

      <p className="text-secondary mb-4">
        Studio greets you with templates: Baseplate, Obby, City, Racing. Pick Baseplate. I know the
        others look tempting but they come with pre-built mechanics that are hard to untangle when
        you are still learning. An empty baseplate forces you to understand every piece you add.
      </p>
      <p className="text-secondary mb-4">
        Once you are comfortable, loading a template and reading its scripts is a great way to learn.
        But week one? Start from nothing.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        3. Drop your first part
      </h2>

      <p className="text-secondary mb-4">
        Parts are the Legos of Roblox. Right-click in the viewport or the Workspace panel, hit{" "}
        <strong>Insert Object &rarr; Part</strong>. A gray block appears at your camera&apos;s focus
        point. Move it, scale it, rotate it with Ctrl+2, Ctrl+3, Ctrl+4.
      </p>

      <p className="text-secondary mb-4">Or create one from code:</p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`-- Create a part at the origin and parent it to Workspace
local part = Instance.new("Part")
part.Position = Vector3.new(0, 10, 0)
part.Anchored = true
part.BrickColor = BrickColor.new("Bright red")
part.Parent = workspace`}
      </pre>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        4. Write your first script
      </h2>

      <p className="text-secondary mb-4">
        Hover over your part in Workspace, click <strong>+</strong>, and add both a{" "}
        <code className="font-mono text-sm">ClickDetector</code> and a{" "}
        <code className="font-mono text-sm">Script</code>. Double-click the Script and paste this:
      </p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`local part = script.Parent
local detector = part.ClickDetector

detector.MouseClick:Connect(function(player)
  part.BrickColor = BrickColor.Random()
  part.Material = Enum.Material.Neon
  print(player.Name .. " clicked the part!")
end)`}
      </pre>

      <p className="text-secondary mb-4">
        Click the part in-game and it changes color, goes neon, and prints who clicked it. That{" "}
        <code className="font-mono text-sm">print</code> line writes to the Output window so you
        can see it happen. Server scripts modify the world. LocalScripts handle UI and input but
        cannot change things for other players. Different tools for different jobs.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        5. Test it. Publish it.
      </h2>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          Press <code className="font-mono text-sm">F5</code> or hit Play. Your character spawns,
          click the part and watch it flash.
        </li>
        <li>
          <code className="font-mono text-sm">Shift+F5</code> runs a multiplayer test with simulated
          clients. Useful for checking if things replicate properly.
        </li>
        <li>
          Ready for the world? <strong>File &rarr; Publish to Roblox</strong>. Name it, describe it,
          pick a genre and devices. Set it to Public.
        </li>
        <li>
          Monetization lives in <strong>Game Settings &rarr; Monetization</strong> &mdash; flip on
          game passes, developer products, and private servers when you are ready.
        </li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        What is next?
      </h2>

      <p className="text-secondary mb-4">
        You shipped something. Now level it up. Grab production-ready code from{" "}
        <Link href="/luau-snippets" className="text-primary hover:underline">
          Luau Snippets
        </Link>{" "}
        for DataStores, Tweens, and remote events. Punch your numbers into the{" "}
        <Link href="/devex-calculator" className="text-primary hover:underline">
          DevEx Calculator
        </Link>{" "}
        to see what monetization actually pays out. And read{" "}
        <Link href="/studio-tips" className="text-primary hover:underline">
          Studio Tips
        </Link>{" "}
        for plugins and shortcuts that stop Studio from fighting you.
      </p>

      <p className="text-secondary mb-4">
        Bookmark{" "}
        <Link
          href="https://create.roblox.com/docs"
          className="text-primary hover:underline"
        >
          create.roblox.com/docs
        </Link>{" "}
        — official docs for every API, class, and enum.
      </p>
    </div>
  );
}
