import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit3, LogOut } from "lucide-react";
import { useState } from "react";

const rewardCards = [
  { amount: "$28,000", income: "+1120", code: "40pEGq" },
  { amount: "$29,000", income: "+1160", code: "EC5ilF" },
  { amount: "$30,000", income: "+1200", code: "Bw4yDX" },
];

const filters = [
  { label: "All", count: 1897 },
  { label: "100-199", count: 55 },
  { label: "200-399", count: 1119 },
];

export default function MyScreen() {
  const [activeFilter, setActiveFilter] = useState(0);
  const [showLogout, setShowLogout] = useState(false);

  return (
    <div className="px-4 pt-6 space-y-5" data-ocid="my.page">
      <div className="flex items-center gap-4">
        <Avatar
          className="h-16 w-16 border-2"
          style={{ borderColor: "oklch(0.64 0.13 215)" }}
        >
          <AvatarFallback
            style={{
              background: "oklch(0.38 0.16 255)",
              color: "white",
              fontWeight: 700,
              fontSize: "1.25rem",
            }}
          >
            RS
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="text-foreground font-bold text-xl">Rahul Sharma</p>
          <button
            type="button"
            className="flex items-center gap-1 text-primary text-sm font-medium mt-0.5"
            data-ocid="my.edit_button"
          >
            <Edit3 size={13} /> Edit Profile
          </button>
        </div>
      </div>

      <div className="cashback-gradient rounded-2xl p-5 shadow-card">
        <p className="text-white/80 text-sm font-medium">Cashback</p>
        <p className="text-white text-3xl font-black mt-0.5">4%</p>
        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { label: "Balance", value: "$207.27" },
            { label: "Reward", value: "$4" },
            { label: "Pending", value: "$0" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="rounded-xl p-2.5"
              style={{ background: "rgba(255,255,255,0.15)" }}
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
        <h2 className="text-foreground font-bold text-base mb-3">Rewards</h2>

        <div className="flex gap-2 mb-4" data-ocid="rewards.tab">
          {filters.map(({ label, count }, i) => (
            <button
              type="button"
              key={label}
              data-ocid="rewards.filter.tab"
              onClick={() => setActiveFilter(i)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors"
              style={{
                background:
                  activeFilter === i
                    ? "oklch(0.38 0.16 255)"
                    : "oklch(0.20 0.04 235)",
                color: activeFilter === i ? "white" : "oklch(0.72 0.04 230)",
                border: "1px solid oklch(0.23 0.05 235)",
              }}
            >
              {label}
              <Badge
                className="text-[9px] h-4 px-1.5 rounded-full border-0 font-bold"
                style={{
                  background:
                    activeFilter === i
                      ? "rgba(255,255,255,0.2)"
                      : "oklch(0.23 0.05 235)",
                  color: activeFilter === i ? "white" : "oklch(0.72 0.04 230)",
                }}
              >
                {count}
              </Badge>
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {rewardCards.map((card, i) => (
            <div
              key={card.code}
              data-ocid={`rewards.item.${i + 1}`}
              className="rounded-xl p-4 flex items-center justify-between"
              style={{
                background: "oklch(0.15 0.04 235)",
                border: "1px solid oklch(0.23 0.05 235)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black"
                  style={{
                    background: "oklch(0.38 0.16 255 / 0.25)",
                    color: "oklch(0.64 0.13 215)",
                  }}
                >
                  INR
                </div>
                <div>
                  <p className="text-foreground font-bold text-sm">
                    {card.amount}
                  </p>
                  <p className="text-accent text-xs font-semibold mt-0.5">
                    {card.income}
                  </p>
                  <p className="text-muted-foreground text-[10px] mt-0.5">
                    Code: {card.code}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                data-ocid={`rewards.button.${i + 1}`}
                className="orange-gradient text-white font-bold text-xs px-4 rounded-lg border-0 shadow-none"
              >
                Claim
              </Button>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant="outline"
        data-ocid="my.delete_button"
        onClick={() => setShowLogout(true)}
        className="w-full h-12 text-sm font-bold rounded-xl flex items-center justify-center gap-2 border-destructive text-destructive hover:bg-destructive/10"
      >
        <LogOut size={16} /> Logout
      </Button>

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

      <AlertDialog open={showLogout} onOpenChange={setShowLogout}>
        <AlertDialogContent
          className="max-w-[340px] rounded-2xl"
          style={{
            background: "oklch(0.15 0.04 235)",
            border: "1px solid oklch(0.23 0.05 235)",
          }}
          data-ocid="my.dialog"
        >
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">
              Confirm Logout
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Are you sure you want to log out of your account?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel
              data-ocid="my.cancel_button"
              className="border-border text-muted-foreground hover:bg-muted/50"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="my.confirm_button"
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
