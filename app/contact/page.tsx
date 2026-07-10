import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach the Roblox Dev Tools team with corrections, suggestions, or questions.",
};

export default function ContactPage() {
  return (
    <>
      <h1>Contact</h1>
      <p>
        Found a broken snippet or want to suggest a tool? We welcome corrections and feedback. The fastest way to reach us is by email:
      </p>
      <p style={{ fontSize: "16px", fontWeight: 700 }}>
        <a href="mailto:hello@robloxguides.xyz">hello@robloxguides.xyz</a>
      </p>
      <p>
        Please include the page name and the snippet or figure in question so we can verify it. We read every message but may not reply to each one individually.
      </p>
      <p>
        For anything related to your Roblox account, DevEx payouts, or Studio access, contact <a href="https://www.roblox.com/support">Roblox Support</a> directly — we cannot help with account or payout issues.
      </p>
      <p className="callout">
        <strong>Note:</strong> This site is independent and not affiliated with Roblox Corporation. We cannot recover accounts, process DevEx, or provide official support.
      </p>
    </>
  );
}
