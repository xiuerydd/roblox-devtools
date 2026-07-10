import type { Metadata } from "next";
import Link from "next/link";

const DOMAIN = "https://devtools.robloxguides.xyz";

export const metadata: Metadata = {
  title: "Studio Tips",
  description:
    "Roblox Studio efficiency tips: keyboard shortcuts, recommended plugins, Agentic Studio workflows, and performance habits that shorten the plan-build-test loop for creators.",
};

export default function StudioTipsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">
        Studio Tips
      </h1>

      <p className="text-secondary mb-4">
        Studio is a powerful IDE glued to a game engine. The faster you move through it, the more time
        you spend building and less time fighting the interface. These are the shortcuts, plugins, and
        habits experienced creators use every single session.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Shortcuts worth memorizing
      </h2>

      <p className="text-secondary mb-4">
        You can build with the mouse alone. You will be slow. Learn these eight and your hand never
        leaves the keyboard:
      </p>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          <code className="font-mono text-sm">Ctrl+1</code> &mdash; Select. Your default viewport state.
        </li>
        <li>
          <code className="font-mono text-sm">Ctrl+2</code> &mdash; Move. Arrows for world or local axes.
        </li>
        <li>
          <code className="font-mono text-sm">Ctrl+3</code> &mdash; Scale. Hold Shift to keep proportions.
        </li>
        <li>
          <code className="font-mono text-sm">Ctrl+4</code> &mdash; Rotate. Hold Ctrl for 5-degree snaps.
        </li>
        <li>
          <code className="font-mono text-sm">F</code> &mdash; Focus camera on selection. Use this constantly.
        </li>
        <li>
          <code className="font-mono text-sm">Ctrl+D</code> &mdash; Duplicate. Preserves parent-child, faster
          than copy-paste.
        </li>
        <li>
          <code className="font-mono text-sm">Alt+drag</code> &mdash; Duplicate-and-move in one gesture.
          This one saves the most time in Studio, period.
        </li>
        <li>
          <code className="font-mono text-sm">F5</code> &mdash; Play.{" "}
          <code className="font-mono text-sm">Shift+F5</code> &mdash; Multi-client test for replication checks.
        </li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Plugins that earn their keep
      </h2>

      <p className="text-secondary mb-4">
        These extend Studio with stuff Roblox has not gotten around to adding. Grab them from the Creator
        Store, they show up under the Plugins tab.
      </p>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">Building Tools by F3X</div>
        <p className="text-secondary text-sm mt-1">
          The community standard for building. Precision move, rotate, and scale with keyboard input for
          exact stud positions. Has its own undo stack separate from Studio&apos;s, which is a lifesaver
          during complex builds.
        </p>
      </div>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">CmdUtl / Shortcut Manager</div>
        <p className="text-secondary text-sm mt-1">
          Bind any keyboard shortcut to any Studio action. Great for repetitive stuff: toggling Collision
          groups, anchoring parts, running a plugin command without digging through menus.
        </p>
      </div>

      <div className="border rounded-lg p-4 mb-3 bg-white">
        <div className="font-semibold text-primary">Moon Animator</div>
        <p className="text-secondary text-sm mt-1">
          Way easier than Studio&apos;s built-in Animation Editor for character work. Supports inverse
          kinematics and exports straight to Roblox animation format.
        </p>
      </div>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Agentic Studio: skip the boring parts
      </h2>

      <p className="text-secondary mb-4">
        As of 2026, Studio has an Agent mode in the Assistant panel. You describe something in plain
        English and it plans, scripts, and places objects. It is great for scaffolding: leaderboards,
        lobby decorations, round timers. It is terrible at nuanced game design, complex state machines,
        or performance-critical code. Use it for setup, then take over for the real work.
      </p>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
        {`-- Good prompt for the Assistant:
-- "Place 20 spawn locations evenly spaced
--  around a 100-stud-radius circle at y=5"
--
-- Bad prompt:
-- "Make the game fun"`}
      </pre>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">
        Performance rules to live by
      </h2>

      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          <strong>Anchor everything static.</strong> Every unanchored part runs through the physics engine
          each frame. A building with 500 loose bricks burns CPU for zero reason. Anchor what does not move.
        </li>
        <li>
          <strong>Merge where you can.</strong> Union tool or combined meshes beat stacking individual parts.
          Fewer parts = fewer draw calls + less replication overhead.
        </li>
        <li>
          <strong>Events over polling.</strong> Do not write{" "}
          <code className="font-mono text-sm">while wait() do</code> loops checking conditions every frame.
          Connect to <code className="font-mono text-sm">.Touched</code>,{" "}
          <code className="font-mono text-sm">.Changed</code>, or BindableEvents instead. They fire when
          something happens, not constantly.
        </li>
        <li>
          <strong>Turn on StreamingEnabled.</strong> Loads only nearby parts instead of the whole map.
          Huge memory savings on big games.
        </li>
        <li>
          <strong>Profile first.</strong> <code className="font-mono text-sm">Ctrl+Shift+F6</code> opens the
          MicroProfiler. It shows exactly where your frame time goes. Guess less, measure more.
        </li>
      </ul>

      <p className="text-secondary mb-4">
        Use event-driven code from{" "}
        <Link href="/luau-snippets" className="text-primary hover:underline">
          Luau Snippets
        </Link>{" "}
        to replace those polling loops, and check the{" "}
        <Link href="/devex-calculator" className="text-primary hover:underline">
          DevEx Calculator
        </Link>{" "}
        to see what a well-optimized game can earn.
      </p>
    </div>
  );
}
