"use client";

import { useEffect, useState } from "react";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("cookies-accepted")) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-banner-inner">
        <p>
          We use cookies and similar technologies to enhance your experience and serve ads.{" "}
          By continuing to browse, you consent to our use of cookies.{" "}
          <a href="/cookie-policy">Learn more</a>
        </p>
        <button
          className="cookie-banner-btn"
          onClick={() => {
            localStorage.setItem("cookies-accepted", "true");
            setVisible(false);
          }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
