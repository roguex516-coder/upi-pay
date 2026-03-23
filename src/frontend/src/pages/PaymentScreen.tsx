import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Check, Plus, X } from "lucide-react";
import { useState } from "react";

const paymentMethods = [
  {
    name: "PhonePe",
    upiId: "rahul@ybl",
    limit: "₹10.00~₹100000.00",
    status: "Enabled",
    color: "oklch(0.45 0.20 290)",
  },
  {
    name: "Paytm",
    upiId: "rahul@paytm",
    limit: "₹10.00~₹100000.00",
    status: "Enabled",
    color: "oklch(0.55 0.18 215)",
  },
  {
    name: "Mobikwik",
    upiId: "rahul@ikwik",
    limit: "₹10.00~₹100000.00",
    status: "Enabled",
    color: "oklch(0.50 0.20 250)",
  },
  {
    name: "Freecharge",
    upiId: "rahul@fc",
    limit: "₹10.00~₹100000.00",
    status: "Failed",
    color: "oklch(0.60 0.22 25)",
  },
];

function getInitials(name: string) {
  return name.slice(0, 2).toUpperCase();
}

export default function PaymentScreen() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newUpiId, setNewUpiId] = useState("");
  const [newName, setNewName] = useState("");

  return (
    <div className="px-4 pt-6 space-y-4" data-ocid="payment.page">
      <h1 className="text-foreground font-bold text-xl">Payment</h1>

      {/* Warning Banner */}
      <div
        className="rounded-xl p-4 flex items-start gap-3"
        style={{
          background: "oklch(0.63 0.22 25 / 0.15)",
          border: "1px solid oklch(0.63 0.22 25 / 0.4)",
        }}
        data-ocid="payment.error_state"
      >
        <AlertTriangle
          size={18}
          className="mt-0.5 shrink-0"
          style={{ color: "oklch(0.72 0.20 45)" }}
        />
        <p
          className="text-sm font-medium"
          style={{ color: "oklch(0.85 0.12 35)" }}
        >
          Please use Freecharge or Mobikwik wallet for payment!
        </p>
      </div>

      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2 className="text-foreground font-bold text-base">Payment Methods</h2>
        <Button
          variant="outline"
          size="sm"
          data-ocid="payment.open_modal_button"
          onClick={() => setShowAddDialog(true)}
          className="gap-1.5 text-xs border-primary text-primary hover:bg-primary/10"
        >
          <Plus size={14} /> Add UPI ID
        </Button>
      </div>

      {/* Payment method cards */}
      <div className="space-y-3" data-ocid="payment.list">
        {paymentMethods.map((method, i) => (
          <div
            key={method.name}
            data-ocid={`payment.item.${i + 1}`}
            className="rounded-xl p-4 flex items-center gap-4"
            style={{
              background: "oklch(0.15 0.04 235)",
              border: "1px solid oklch(0.23 0.05 235)",
            }}
          >
            {/* Icon */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
              style={{ background: method.color }}
            >
              {getInitials(method.name)}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-foreground font-bold text-sm">{method.name}</p>
              <p className="text-muted-foreground text-xs mt-0.5">
                {method.upiId}
              </p>
              <p className="text-muted-foreground text-[10px] mt-0.5">
                {method.limit}
              </p>
            </div>

            {/* Status */}
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
              style={{
                background:
                  method.status === "Enabled"
                    ? "oklch(0.72 0.18 150 / 0.15)"
                    : "oklch(0.63 0.22 25 / 0.15)",
                color:
                  method.status === "Enabled"
                    ? "oklch(0.72 0.18 150)"
                    : "oklch(0.72 0.22 25)",
              }}
            >
              {method.status === "Enabled" ? (
                <Check size={12} />
              ) : (
                <X size={12} />
              )}
              {method.status}
            </div>
          </div>
        ))}
      </div>

      {/* Add UPI Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent
          className="max-w-[380px] rounded-2xl"
          style={{
            background: "oklch(0.15 0.04 235)",
            border: "1px solid oklch(0.23 0.05 235)",
          }}
          data-ocid="payment.dialog"
        >
          <DialogHeader>
            <DialogTitle className="text-foreground">Add UPI ID</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-sm">Name</Label>
              <Input
                data-ocid="payment.input"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. PhonePe"
                className="bg-muted border-border text-foreground"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-muted-foreground text-sm">UPI ID</Label>
              <Input
                value={newUpiId}
                onChange={(e) => setNewUpiId(e.target.value)}
                placeholder="e.g. name@ybl"
                className="bg-muted border-border text-foreground"
              />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              data-ocid="payment.cancel_button"
              onClick={() => setShowAddDialog(false)}
              className="border-border text-muted-foreground"
            >
              Cancel
            </Button>
            <Button
              data-ocid="payment.confirm_button"
              onClick={() => {
                setShowAddDialog(false);
                setNewName("");
                setNewUpiId("");
              }}
              style={{ background: "oklch(0.38 0.16 255)" }}
              className="text-white"
            >
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
