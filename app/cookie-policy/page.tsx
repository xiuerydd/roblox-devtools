import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How and why Roblox Dev Tools uses cookies, including Google AdSense advertising cookies, and how to control them.",
};

export default function CookiePolicyPage() {
  return (
    <>
      <h1>Cookie Policy</h1>
      <p className="callout">
        <strong>Last updated:</strong> 2026. This page explains what cookies we use and how you can manage them.
      </p>

      <h2>What Are Cookies</h2>
      <p>
        Cookies are small text files stored on your device by your browser. They let a website remember your actions and preferences over time. Some cookies are essential; others are used for advertising.
      </p>

      <h2>Cookies We Use</h2>
      <p>
        This site itself does not set tracking cookies. We display ads through Google AdSense, which uses cookies such as the DoubleClick cookie to serve ads based on your browsing history. These advertising cookies may record your approximate location, device type, and the pages you visit. You can review and adjust your preferences at{" "}
        <a href="https://www.google.com/settings/ads">Google Ads Settings</a>.
      </p>

      <h2>Your Consent</h2>
      <p>
        When you first visit, a banner asks for your consent to use cookies. If you accept, we store a simple flag in your browser (localStorage key <code>cookies-accepted</code>) so the banner does not reappear. This flag is not sent to us and contains no personal data.
      </p>

      <h2>Managing Cookies</h2>
      <p>
        You can delete or block cookies in your browser settings at any time. Blocking advertising cookies will not break the site, but it may reduce the relevance of the ads shown. To opt out of personalized advertising entirely, use{" "}
        <a href="https://www.google.com/settings/ads">Google Ads Settings</a>.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy as our use of cookies changes. The current version is always available on this page.
      </p>
    </>
  );
}
