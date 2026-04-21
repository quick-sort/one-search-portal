"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/mock-data";
import { UsageRecord, UserProfile } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const [usage, setUsage] = useState<UsageRecord[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    api.getUsage().then(setUsage);
    api.getUser().then(setUser);
  }, []);

  const totalCalls = usage.reduce((s, u) => s + u.calls, 0);
  const totalCost = usage.reduce((s, u) => s + u.cost, 0);

  // group by service
  const byService = usage.reduce<Record<string, { calls: number; cost: number }>>((acc, u) => {
    acc[u.serviceName] = acc[u.serviceName] || { calls: 0, cost: 0 };
    acc[u.serviceName].calls += u.calls;
    acc[u.serviceName].cost += u.cost;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">用量统计</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">账户余额</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">¥{user?.balance.toFixed(2) ?? "--"}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">总调用次数</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{totalCalls.toLocaleString()}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">总消费</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">¥{totalCost.toFixed(2)}</div></CardContent>
        </Card>
      </div>

      {user?.subscriptions && user.subscriptions.length > 0 && (
        <Card>
          <CardHeader><CardTitle>活跃订阅</CardTitle></CardHeader>
          <CardContent>
            <div className="flex gap-2">
              {user.subscriptions.map((sub) => (
                <Badge key={sub.datasetId} variant="secondary">
                  {sub.datasetId} · 到期 {sub.expiresAt}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader><CardTitle>按服务统计</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>服务</TableHead>
                <TableHead className="text-right">调用次数</TableHead>
                <TableHead className="text-right">费用</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Object.entries(byService).map(([name, data]) => (
                <TableRow key={name}>
                  <TableCell className="font-medium">{name}</TableCell>
                  <TableCell className="text-right">{data.calls.toLocaleString()}</TableCell>
                  <TableCell className="text-right">¥{data.cost.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>调用明细</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>日期</TableHead>
                <TableHead>服务</TableHead>
                <TableHead className="text-right">调用次数</TableHead>
                <TableHead className="text-right">费用</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usage.map((u, i) => (
                <TableRow key={i}>
                  <TableCell>{u.date}</TableCell>
                  <TableCell>{u.serviceName}</TableCell>
                  <TableCell className="text-right">{u.calls.toLocaleString()}</TableCell>
                  <TableCell className="text-right">¥{u.cost.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
