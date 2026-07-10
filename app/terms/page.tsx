import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that govern your use of Roblox Dev Tools, including disclaimers and limits of liability.",
};

export default function TermsPage() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p className="callout">
        <strong>Last updated:</strong> 2026. By using this site you agree to the terms below.
      </p>

      <h2>Acceptance of Terms</h2>
      <p>
        By accessing Roblox Dev Tools you agree to these terms. If you do not agree, please do not use the site.
      </p>

      <h2>Use of the Site</h2>
      <p>
        This site is provided for general informational and educational purposes. You may view, copy, and adapt the code snippets for your own projects free of charge. You agree not to misuse the site or use it for any unlawful purpose.
      </p>

      <h2>Accuracy of Information</h2>
      <p>
        Code snippets and DevEx figures are compiled from public sources and can change as Roblox updates its platform. We strive to keep content current, but we make no guarantee that any snippet runs as written or that any payout figure is exact at the moment you read it. Roblox&apos;s official documentation prevails.
      </p>

      <h2>Third-Party Services</h2>
      <p>
        The site links to Roblox and displays third-party advertising (Google AdSense). Those services have their own terms and policies, which govern your relationship with them.
      </p>

      <h2>Disclaimer of Warranty</h2>
      <p>
        The site is provided &quot;as is&quot; without warranties of any kind, express or implied. We do not warrant that the site will be uninterrupted, error-free, or free of harmful components. Code is provided without warranty of fitness for any purpose.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, Roblox Dev Tools and its operator are not liable for any indirect, incidental, or consequential damages arising from your use of, or inability to use, the site or its code.
      </p>

      <h2>Changes</h2>
      <p>
        We may revise these terms at any time. Continued use after changes constitutes acceptance of the revised terms.
      </p>
    </>
  );
}
