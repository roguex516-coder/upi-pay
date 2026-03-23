import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";

const metricCards = [
  { label: "Balance", value: "₹207.27" },
  { label: "Sell", value: "₹0.00" },
  { label: "Deposit", value: "₹607.27" },
  { label: "Commission", value: "₹8.27" },
];

const infoRows = [
  { label: "Real Time Exchange Rate", value: "103 INR/USDT" },
  { label: "In Process Amount", value: "₹0.00" },
  { label: "In Process Orders", value: "0" },
  { label: "Commission Rate", value: "4.00%" },
  { label: "Estimated Income", value: "₹0.00" },
];

const today = new Date().toLocaleDateString("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default function StatisticsScreen() {
  return (
    <div className="px-4 pt-6 space-y-5" data-ocid="statistics.page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-foreground font-bold text-xl">Statistics</h1>
        <span className="text-muted-foreground text-sm">{today}</span>
      </div>

      {/* 2x2 Metric grid */}
      <div className="grid grid-cols-2 gap-3">
        {metricCards.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl p-4"
            style={{
              background: "oklch(0.15 0.04 235)",
              border: "1px solid oklch(0.23 0.05 235)",
            }}
          >
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
              {label}
            </p>
            <p className="text-foreground font-bold text-lg mt-1">{value}</p>
          </div>
        ))}
      </div>

      {/* Info rows */}
      <div
        className="rounded-xl overflow-hidden"
        style={{
          background: "oklch(0.15 0.04 235)",
          border: "1px solid oklch(0.23 0.05 235)",
        }}
      >
        {infoRows.map(({ label, value }, i) => (
          <div
            key={label}
            className="flex items-center justify-between px-4 py-3"
            style={{
              borderBottom:
                i < infoRows.length - 1
                  ? "1px solid oklch(0.23 0.05 235)"
                  : "none",
            }}
          >
            <p className="text-muted-foreground text-sm">{label}</p>
            <p className="text-foreground font-semibold text-sm">{value}</p>
          </div>
        ))}
      </div>

      {/* Start Selling Button */}
      <Button
        data-ocid="statistics.primary_button"
        className="w-full h-14 text-base font-bold rounded-xl text-white flex items-center justify-center gap-2"
        style={{
          background: "oklch(0.55 0.18 155)",
          boxShadow: "0 4px 20px oklch(0.55 0.18 155 / 0.4)",
        }}
      >
        <TrendingUp size={20} />
        Start Selling
      </Button>
    </div>
  );
}
