"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/mock-data";
import { McpService } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PublicPurchasePage() {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<McpService | null>(null);
  const [amount, setAmount] = useState("10000");
  const [done, setDone] = useState(false);

  useEffect(() => { api.getService(id).then((s) => setService(s ?? null)); }, [id]);

  if (!service) return <div className="p-8 text-center text-muted-foreground">加载中...</div>;

  const total = service.pricingModel === "per-call" ? (parseInt(amount) / 1000) * service.price : service.price;

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center px-4 gap-4">
          <Link href={`/services/${id}`}><Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button></Link>
          <span className="font-bold text-xl">购买 {service.name}</span>
        </div>
      </header>
      <div className="container mx-auto px-4 py-8 max-w-lg">
        {done ? (
          <Card>
            <CardContent className="flex flex-col items-center py-12 gap-4">
              <CheckCircle className="h-12 w-12 text-green-500" />
              <p className="text-lg font-semibold">购买成功！</p>
              <Link href="/dashboard"><Button>进入控制台</Button></Link>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{service.name}</CardTitle>
                <Badge>{service.pricingModel === "per-call" ? "按次" : "订阅"}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {service.pricingModel === "per-call" ? (
                <div className="space-y-2">
                  <Label>购买调用次数</Label>
                  <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} step="1000" min="1000" />
                  <p className="text-sm text-muted-foreground">单价: {service.pricingUnit}</p>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">按月订阅，{service.pricingUnit}</p>
              )}
              <div className="flex items-center justify-between p-4 bg-muted rounded-md">
                <span>应付金额</span>
                <span className="text-xl font-bold">¥{total.toFixed(2)}</span>
              </div>
              <Button className="w-full" onClick={() => setDone(true)}>确认支付</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
