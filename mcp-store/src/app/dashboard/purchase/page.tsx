"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/mock-data";
import { McpService } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle } from "lucide-react";

export default function PurchasePage() {
  const [services, setServices] = useState<McpService[]>([]);
  const [selected, setSelected] = useState<McpService | null>(null);
  const [amount, setAmount] = useState("10000");
  const [done, setDone] = useState(false);

  useEffect(() => { api.getServices().then(setServices); }, []);

  const handlePurchase = () => {
    setDone(true);
    setTimeout(() => { setDone(false); setSelected(null); }, 2000);
  };

  const calcPrice = (s: McpService) => {
    if (s.pricingModel === "subscription") return s.price;
    return (parseInt(amount) / 1000) * s.price;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">购买服务</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Card key={s.id} className="cursor-pointer hover:border-primary transition-colors" onClick={() => { setSelected(s); setDone(false); }}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{s.name}</CardTitle>
                <Badge variant={s.pricingModel === "per-call" ? "default" : "secondary"}>
                  {s.pricingModel === "per-call" ? "按次" : "订阅"}
                </Badge>
              </div>
              <CardDescription>{s.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold">{s.pricingUnit}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          {done ? (
            <div className="flex flex-col items-center py-8 gap-4">
              <CheckCircle className="h-12 w-12 text-green-500" />
              <p className="text-lg font-semibold">购买成功！</p>
            </div>
          ) : selected && (
            <>
              <DialogHeader><DialogTitle>购买 {selected.name}</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                {selected.pricingModel === "per-call" ? (
                  <div className="space-y-2">
                    <Label>购买调用次数</Label>
                    <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} step="1000" min="1000" />
                    <p className="text-sm text-muted-foreground">单价: {selected.pricingUnit}</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label>订阅时长</Label>
                    <p className="text-sm text-muted-foreground">按月订阅，{selected.pricingUnit}</p>
                  </div>
                )}
                <div className="flex items-center justify-between p-4 bg-muted rounded-md">
                  <span>应付金额</span>
                  <span className="text-xl font-bold">¥{calcPrice(selected).toFixed(2)}</span>
                </div>
                <Button className="w-full" onClick={handlePurchase}>确认支付</Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
