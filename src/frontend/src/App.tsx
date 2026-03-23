import { BarChart2, CreditCard, Home, User } from "lucide-react";
import { useState } from "react";
import HomeScreen from "./pages/HomeScreen";
import MyScreen from "./pages/MyScreen";
import PaymentScreen from "./pages/PaymentScreen";
import StatisticsScreen from "./pages/StatisticsScreen";

type Tab = "home" | "payment" | "statistics" | "my";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  const tabs = [
    { id: "home" as Tab, label: "Home", icon: Home },
    { id: "payment" as Tab, label: "Payment", icon: CreditCard },
    { id: "statistics" as Tab, label: "Statistics", icon: BarChart2 },
    { id: "my" as Tab, label: "My", icon: User },
  ];

  return (
    <div className="min-h-screen bg-background flex items-start justify-center">
      <div className="w-full max-w-[430px] min-h-screen flex flex-col relative bg-background">
        <div className="flex-1 overflow-y-auto pb-20">
          {activeTab === "home" && <HomeScreen />}
          {activeTab === "payment" && <PaymentScreen />}
          {activeTab === "statistics" && <StatisticsScreen />}
          {activeTab === "my" && <MyScreen />}
        </div>

        <nav
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50"
          style={{
            background: "oklch(0.11 0.03 240)",
            borderTop: "1px solid oklch(0.23 0.05 235)",
          }}
        >
          <div className="flex items-center justify-around h-16 px-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                type="button"
                key={id}
                data-ocid={`nav.${id}.link`}
                onClick={() => setActiveTab(id)}
                className="flex flex-col items-center gap-1 flex-1 py-2 transition-colors"
              >
                <Icon
                  size={22}
                  className={
                    activeTab === id ? "text-primary" : "text-muted-foreground"
                  }
                />
                <span
                  className={`text-[11px] font-medium ${
                    activeTab === id ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {label}
                </span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
