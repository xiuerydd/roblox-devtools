import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Debugging Scripts in Roblox Studio",
  description:
    "How to debug Luau scripts in Roblox Studio: using the Output window, breakpoints, the Watch tab, common error types, and strategies for tracking down hard-to-find bugs.",
};

export default function DebuggingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Debugging Scripts in Roblox Studio</h1>

      <p className="text-secondary mb-4">
        Your script does nothing. Or it throws an error every other time. Or it works on your
        machine but breaks in a live server. Debugging is not a magical skill — it is a workflow.
        Studio gives you the tools; here is how to use them.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">The Output window is your friend</h2>
      <p className="text-secondary mb-4">
        The Output window (<code className="font-mono text-sm">Ctrl+Shift+O</code>) shows errors,
        warnings, and print statements. When something breaks, this is the first place to look.
        Every error message includes a line number and description. Do not just glance at it — read
        the message carefully. &ldquo;attempt to index nil with &lsquo;Parent&rsquo;&rdquo; means
        something you thought existed is nil. Nine times out of ten, the error pinpoints the exact
        line.
      </p>
      <p className="text-secondary mb-4">
        Use <code className="font-mono text-sm">print()</code> generously while developing. Print
        the values of variables at key points. Print when entering and leaving functions. Print
        before a line you suspect is crashing. Once the script works, remove or comment out the
        debug prints — or switch to a proper logging system from the{" "}
        <Link href="/luau-snippets" className="text-primary hover:underline">Luau Snippets</Link> collection.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Breakpoints and the debugger</h2>
      <p className="text-secondary mb-4">
        Printing every value gets old fast. Breakpoints pause execution at a specific line so you
        can inspect everything. Click the line number in the script editor to set a breakpoint (a red
        dot appears). Run the game in Studio and when execution hits that line, the debugger takes over.
      </p>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li><strong>Continue</strong> (<code className="font-mono text-sm">F8</code>) — resume execution until the next breakpoint.</li>
        <li><strong>Step Into</strong> (<code className="font-mono text-sm">F11</code>) — go inside a function call.</li>
        <li><strong>Step Over</strong> (<code className="font-mono text-sm">F10</code>) — execute the current line and stop on the next.</li>
        <li><strong>Step Out</strong> (<code className="font-mono text-sm">Shift+F11</code>) — run until the current function returns.</li>
      </ul>
      <p className="text-secondary mb-4">
        While paused, hover over any variable to see its value, or open the Watch tab to track
        specific expressions. The Call Stack tab shows the chain of function calls that led here —
        invaluable when a utility function is called from ten different places.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Common error patterns</h2>
      <p className="text-secondary mb-4">
        A few errors show up constantly, and knowing them saves hours:
      </p>
      <ul className="list-disc pl-6 text-secondary space-y-2 mb-6">
        <li>
          <strong>Attempt to index nil</strong> — You assumed something existed. The most common
          cause: an Instance was destroyed or never parented. Check that the path is valid before
          accessing properties.
        </li>
        <li>
          <strong>Invalid argument type</strong> — You passed the wrong type to a function.
          <code className="font-mono text-sm">CFrame.new()</code> expects numbers, not a Vector3.
        </li>
        <li>
          <strong>Workspace is not a valid member</strong> — This usually means the script is a
          LocalScript running where it should not. LocalScripts only run in Client context
          (PlayerGui, StarterPlayerScripts, etc.), not in ServerScriptService.
        </li>
        <li>
          <strong>Yield in a nil thread</strong> — You called <code className="font-mono text-sm">wait()</code> or
          <code className="font-mono text-sm">task.wait()</code> in a thread that no longer exists,
          often because the parent object was destroyed while the script was waiting.
        </li>
      </ul>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Script analysis for deeper bugs</h2>
      <p className="text-secondary mb-4">
        Studio includes a Script Analysis panel (<code className="font-mono text-sm">View &rarr; Script Analysis</code>)
        that scans for common mistakes — unused variables, nil accesses, type mismatches — without
        running the game. It is essentially a linter. Run it before you hit Play and it catches
        half the bugs before they happen.
      </p>
      <p className="text-secondary mb-4">
        For performance bugs (lag, memory leaks, stuttering), use the MicroProfiler
        (<code className="font-mono text-sm">Ctrl+Shift+F6</code>). It shows exactly where each frame
        spends its time. Our <Link href="/studio-tips" className="text-primary hover:underline">Studio Tips</Link> page covers performance profiling
        in more detail.
      </p>

      <h2 className="text-xl font-semibold text-primary mt-8 mb-3">Reproducing the issue</h2>
      <p className="text-secondary mb-4">
        The hardest bugs are the ones you cannot consistently trigger. If a bug happens every third
        time or only in a live server, the root cause is usually a race condition, a replication
        issue (the server and client seeing different states), or timing (something does not exist
        yet when the script runs). Test with <code className="font-mono text-sm">Shift+F5</code>
        (multi-client simulation) to catch replication bugs before publishing.
      </p>
      <p className="text-secondary mb-4">
        When you find the cause, fix it in the shared function or module, not just in one caller.
        A fix in one place but not the others means the same bug surfaces in a different path later.
        See the <Link href="/getting-started" className="text-primary hover:underline">Getting Started</Link> guide if you need a refresher on Luau basics before diving
        into the debugger.
      </p>
    </div>
  );
}
