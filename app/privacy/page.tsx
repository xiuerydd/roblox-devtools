import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Roblox Dev Tools handles your information, including Google AdSense cookie usage and your options for personalized advertising.",
};

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="callout">
        <strong>Last updated:</strong> 2026. This page explains how we handle your information when you use this site.
      </p>

      <p>
        Roblox Dev Tools is a static reference site. We do not require accounts, logins, or payments, and we do not intentionally collect personal information about visitors. The only data that may be stored on your device comes from our advertising partner, Google AdSense.
      </p>

      <h2>Information We Collect</h2>
      <p>
        We do not ask for your name, email, or any personal details. The code snippets and guides on this site are served as static files. We do not operate a backend that stores visitor data.
      </p>

      <h2>Google AdSense and Cookies</h2>
      <p>
        We display advertisements through Google AdSense. AdSense uses cookies to serve ads based on your prior visits to this and other websites. These cookies may record non-personally-identifying information such as your approximate location, browser type, and pages viewed. You can review and manage your ad preferences, and opt out of personalized advertising, through{" "}
        <a href="https://www.google.com/settings/ads">Google Ads Settings</a>. Learn more at{" "}
        <a href="https://policies.google.com/technologies/ads">Google&apos;s Advertising Policies</a>.
      </p>

      <h2>Third-Party Links</h2>
      <p>
        This site links to Roblox Creator Hub and other developer resources. Those services have their own privacy practices, which we do not control.
      </p>

      <h2>Children&apos;s Privacy</h2>
      <p>
        This site is intended for a general audience and does not knowingly collect personal information from children. If you believe a child has shared information with us, contact us and we will remove it.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this policy from time to time. Material changes will be reflected on this page with a revised date. Continued use of the site after changes constitutes acceptance of the updated policy.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent through the <a href="/contact">contact page</a>.
      </p>
    </>
  );
}
