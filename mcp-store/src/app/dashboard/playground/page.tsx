"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/mock-data";
import { McpService, McpEndpoint } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Play, Loader2 } from "lucide-react";

export default function PlaygroundPage() {
  const [services, setServices] = useState<McpService[]>([]);
  const [selectedEndpoint, setSelectedEndpoint] = useState<{ service: McpService; endpoint: McpEndpoint } | null>(null);
  const [params, setParams] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { api.getServices().then(setServices); }, []);

  const selectEndpoint = (service: McpService, endpoint: McpEndpoint) => {
    setSelectedEndpoint({ service, endpoint });
    setParams(Object.fromEntries(endpoint.parameters.map((p) => [p.name, ""])));
    setResult("");
  };

  const handleCall = async () => {
    if (!selectedEndpoint) return;
    setLoading(true);
    const res = await api.callEndpoint(selectedEndpoint.endpoint.path, params);
    setResult(JSON.stringify(res, null, 2));
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Playground</h1>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* Endpoint list */}
        <Card>
          <CardHeader><CardTitle className="text-base">选择接口</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {services.map((s) =>
              s.endpoints.map((ep) => (
                <button
                  key={ep.path}
                  onClick={() => selectEndpoint(s, ep)}
                  className={`w-full text-left p-2 rounded-md text-sm transition-colors ${
                    selectedEndpoint?.endpoint.path === ep.path ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">{ep.method}</Badge>
                    <span className="font-mono truncate">{ep.path}</span>
                  </div>
                  <div className="text-xs mt-1 opacity-70">{s.name}</div>
                </button>
              ))
            )}
          </CardContent>
        </Card>

        {/* Request / Response */}
        <div className="space-y-4">
          {selectedEndpoint ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base font-mono">
                    <Badge>{selectedEndpoint.endpoint.method}</Badge>
                    {selectedEndpoint.endpoint.path}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedEndpoint.endpoint.parameters.map((p) => (
                    <div key={p.name} className="space-y-1">
                      <Label className="flex items-center gap-2">
                        <span className="font-mono">{p.name}</span>
                        <span className="text-xs text-muted-foreground">({p.type})</span>
                        {p.required && <Badge variant="destructive" className="text-xs">必填</Badge>}
                      </Label>
                      <Input
                        placeholder={p.description}
                        value={params[p.name] || ""}
                        onChange={(e) => setParams({ ...params, [p.name]: e.target.value })}
                      />
                    </div>
                  ))}
                  <Button onClick={handleCall} disabled={loading}>
                    {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Play className="h-4 w-4 mr-2" />}
                    发送请求
                  </Button>
                </CardContent>
              </Card>

              {result && (
                <Card>
                  <CardHeader><CardTitle className="text-base">响应结果</CardTitle></CardHeader>
                  <CardContent>
                    <pre className="rounded-md bg-muted p-4 text-sm overflow-auto max-h-96">{result}</pre>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                ← 从左侧选择一个接口开始测试
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
