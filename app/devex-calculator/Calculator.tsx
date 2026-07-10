"use client";

import { useState } from "react";

const DEVEX_RATE = 0.0038;
const MARKET_FEE = 0.3;

export function Calculator() {
  const [robux, setRobux] = useState(100000);
  const usdGross = robux * DEVEX_RATE;
  const usdAfterFee = usdGross * (1 - MARKET_FEE);

  return (
    <div className="border rounded-lg p-4 bg-white mb-6">
      <div className="font-semibold text-primary mb-2">Enter Robux amount</div>
      <div className="flex items-center gap-2 mb-4">
        <input
          type="number"
          value={robux}
          min={0}
          step={1000}
          onChange={(e) => setRobux(Math.max(0, Number(e.target.value) || 0))}
          className="border rounded px-3 py-2 w-48 text-sm font-mono"
        />
        <span className="text-secondary text-sm font-mono">R$</span>
      </div>

      <pre className="bg-[#1e1e2e] text-[#cdd6f4] p-4 rounded-lg text-sm leading-relaxed overflow-x-auto">
{`Robux input     : ${robux.toLocaleString()} R$
DevEx rate      : $0.0038 / R$
Gross USD       : $${usdGross.toFixed(2)}
Market fee (30%): -$${(usdGross * MARKET_FEE).toFixed(2)}
─────────────────────────
Net payout      : $${usdAfterFee.toFixed(2)}`}
      </pre>
    </div>
  );
}
