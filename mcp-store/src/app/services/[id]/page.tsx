"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/mock-data";
import { McpService } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<McpService | null>(null);

  useEffect(() => {
    api.getService(id).then((s) => setService(s ?? null));
  }, [id]);

  if (!service) return <div className="p-8 text-center text-muted-foreground">加载中...</div>;

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center px-4 gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon"><ArrowLeft className="h-4 w-4" /></Button>
          </Link>
          <span className="font-bold text-xl">MCP Store</span>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">{service.name}</h1>
            <p className="mt-2 text-muted-foreground">{service.description}</p>
          </div>
          <div className="text-right">
            <Badge variant={service.pricingModel === "per-call" ? "default" : "secondary"} className="mb-2">
              {service.pricingModel === "per-call" ? "按次计费" : "订阅制"}
            </Badge>
            <div className="text-2xl font-bold">{service.pricingUnit}</div>
          </div>
        </div>

        {service.endpoints.map((ep) => (
          <Card key={ep.path}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base font-mono">
                <Badge variant="outline">{ep.method}</Badge>
                {ep.path}
              </CardTitle>
              <p className="text-sm text-muted-foreground">{ep.description}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">参数</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>名称</TableHead>
                      <TableHead>类型</TableHead>
                      <TableHead>必填</TableHead>
                      <TableHead>说明</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ep.parameters.map((p) => (
                      <TableRow key={p.name}>
                        <TableCell className="font-mono text-sm">{p.name}</TableCell>
                        <TableCell className="text-sm">{p.type}</TableCell>
                        <TableCell>{p.required ? <Badge variant="destructive">必填</Badge> : <Badge variant="secondary">可选</Badge>}</TableCell>
                        <TableCell className="text-sm">{p.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <div>
                <h3 className="font-semibold mb-2">响应示例</h3>
                <pre className="rounded-md bg-muted p-4 text-sm overflow-auto">
                  {JSON.stringify(ep.exampleResponse, null, 2)}
                </pre>
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="flex gap-4">
          <Link href={`/purchase/${service.id}`}>
            <Button size="lg">立即购买</Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">登录后试用</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
