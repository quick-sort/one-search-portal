"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/mock-data";
import { McpService } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { Search, Globe, Database, GraduationCap } from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  Web: <Globe className="h-5 w-5" />,
  Academic: <GraduationCap className="h-5 w-5" />,
  Data: <Database className="h-5 w-5" />,
};

export default function HomePage() {
  const [services, setServices] = useState<McpService[]>([]);

  useEffect(() => {
    api.getServices().then(setServices);
  }, []);

  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2 font-bold text-xl">
            <Search className="h-6 w-6" />
            MCP Store
          </div>
          <div className="flex gap-2">
            <Link href="/login">
              <Button variant="ghost">登录</Button>
            </Link>
            <Link href="/register">
              <Button>注册</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          强大的 MCP API 服务
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          提供网页搜索、学术论文检索、数据集查询等 API 接口，按需付费，即刻接入
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="#pricing">
            <Button size="lg">查看定价</Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">开始使用</Button>
          </Link>
        </div>
      </section>

      {/* Services */}
      <section id="pricing" className="container mx-auto px-4 pb-20">
        <Tabs defaultValue="all">
          <div className="flex justify-center mb-8">
            <TabsList>
              <TabsTrigger value="all">全部</TabsTrigger>
              {categories.map((c) => (
                <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value="all">
            <ServiceGrid services={services} />
          </TabsContent>
          {categories.map((c) => (
            <TabsContent key={c} value={c}>
              <ServiceGrid services={services.filter((s) => s.category === c)} />
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </div>
  );
}

function ServiceGrid({ services }: { services: McpService[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <Card key={service.id} className="flex flex-col">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {categoryIcons[service.category]}
                <CardTitle className="text-lg">{service.name}</CardTitle>
              </div>
              <Badge variant={service.pricingModel === "per-call" ? "default" : "secondary"}>
                {service.pricingModel === "per-call" ? "按次计费" : "订阅制"}
              </Badge>
            </div>
            <CardDescription>{service.description}</CardDescription>
          </CardHeader>
          <CardContent className="mt-auto space-y-4">
            <div className="text-2xl font-bold">{service.pricingUnit}</div>
            <div className="text-sm text-muted-foreground">
              {service.endpoints.length} 个接口 · {service.endpoints.map((e) => e.method + " " + e.path).join(", ")}
            </div>
            <Link href={`/services/${service.id}`}>
              <Button className="w-full mt-2">查看详情</Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
