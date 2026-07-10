import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "What Roblox Dev Tools is, who runs it, and how it relates to Roblox Corporation.",
};

export default function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>
        Roblox Dev Tools is an independent, fan-made reference that collects the Luau snippets, DevEx calculators, Studio tips, and Creator Store guidance that Roblox creators reach for most often. Everything is static, free, and requires no login.
      </p>
      <p>
        This site is operated by an independent creator and is <strong>not affiliated with, endorsed by, or sponsored by Roblox Corporation</strong>. Roblox and DevEx are trademarks of Roblox Corporation; all referenced tools and documentation belong to their respective owners.
      </p>
      <p>
        Content is compiled from public documentation and community experience for learning reference only. Roblox keeps updating Creator Hub and Studio, so we revise scripts and numbers as the platform changes — but Roblox&apos;s official documentation is the final authority.
      </p>
      <p>
        The site is supported by non-personalized advertising and contains no accounts or tracking beyond standard ad cookies.
      </p>
    </>
  );
}
