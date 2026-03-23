import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const transactions = [
  {
    id: "tx1",
    date: "2024-01-15",
    time: "14:32",
    amount: "₹300.00",
    status: "Completed",
  },
  {
    id: "tx2",
    date: "2024-01-14",
    time: "09:15",
    amount: "₹100.00",
    status: "Completed",
  },
  {
    id: "tx3",
    date: "2024-01-13",
    time: "16:48",
    amount: "₹207.27",
    status: "Close",
  },
  {
    id: "tx4",
    date: "2024-01-12",
    time: "11:20",
    amount: "₹150.00",
    status: "Completed",
  },
  {
    id: "tx5",
    date: "2024-01-10",
    time: "08:05",
    amount: "₹50.00",
    status: "Close",
  },
];

export default function HomeScreen() {
  return (
    <div className="px-4 pt-6 space-y-5" data-ocid="home.page">
      <div className="flex items-center gap-3">
        <Avatar
          className="h-12 w-12 border-2"
          style={{ borderColor: "oklch(0.64 0.13 215)" }}
        >
          <AvatarFallback
            style={{
              background: "oklch(0.38 0.16 255)",
              color: "white",
              fontWeight: 700,
            }}
          >
            RS
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-bold text-foreground text-lg leading-tight">
            Rahul Sharma
          </p>
          <p className="text-muted-foreground text-sm">ID: UPI2024001</p>
        </div>
      </div>

      <div className="balance-gradient rounded-2xl p-5 shadow-card">
        <p className="text-white/70 text-sm font-medium mb-1">
          Available Balance
        </p>
        <p className="text-white text-4xl font-bold tracking-tight mb-5">
          ₹207.27
        </p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Deposit", value: "₹607.27" },
            { label: "Withdrawal", value: "₹400.00" },
            { label: "Commission", value: "₹8.27" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl p-3"
              style={{ background: "rgba(255,255,255,0.12)" }}
            >
              <p className="text-white/60 text-[10px] font-medium uppercase tracking-wider">
                {label}
              </p>
              <p className="text-white font-bold text-sm mt-0.5">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-foreground font-bold text-base mb-3">
          Transaction History
        </h2>
        <div className="space-y-3" data-ocid="transactions.list">
          {transactions.map((tx, i) => (
            <div
              key={tx.id}
              data-ocid={`transactions.item.${i + 1}`}
              className="rounded-xl p-4 flex items-center justify-between"
              style={{
                background: "oklch(0.15 0.04 235)",
                border: "1px solid oklch(0.23 0.05 235)",
              }}
            >
              <div className="min-w-[80px]">
                <p className="text-foreground text-xs font-semibold">
                  {tx.date}
                </p>
                <p className="text-muted-foreground text-xs mt-0.5">
                  {tx.time}
                </p>
              </div>
              <div className="flex-1 px-3">
                <p className="text-muted-foreground text-xs font-medium">
                  Deposit
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <p className="text-accent font-bold text-sm">{tx.amount}</p>
                <Badge
                  className="text-[10px] px-2 py-0.5 font-semibold border-0"
                  style={{
                    background:
                      tx.status === "Completed"
                        ? "oklch(0.35 0.14 150 / 0.25)"
                        : "oklch(0.4 0 0 / 0.3)",
                    color:
                      tx.status === "Completed"
                        ? "oklch(0.72 0.18 150)"
                        : "oklch(0.72 0.04 230)",
                  }}
                >
                  {tx.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-muted-foreground text-xs pb-2">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="underline hover:text-foreground transition-colors"
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
