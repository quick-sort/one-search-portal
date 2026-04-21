"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/mock-data";
import { ApiKey } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Copy, Plus, Trash2, Eye, EyeOff } from "lucide-react";

export default function KeysPage() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [newName, setNewName] = useState("");
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState<Record<string, boolean>>({});

  useEffect(() => { api.getApiKeys().then(setKeys); }, []);

  const createKey = () => {
    if (!newName.trim()) return;
    const key: ApiKey = {
      id: Date.now().toString(),
      name: newName,
      key: "mcp_sk_" + Math.random().toString(36).slice(2, 18),
      createdAt: new Date().toISOString().split("T")[0],
      lastUsedAt: null,
    };
    setKeys([...keys, key]);
    setNewName("");
    setOpen(false);
  };

  const deleteKey = (id: string) => setKeys(keys.filter((k) => k.id !== id));
  const toggleVisible = (id: string) => setVisible((v) => ({ ...v, [id]: !v[id] }));
  const maskKey = (key: string) => key.slice(0, 10) + "••••••••";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">API Keys</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button />}>
            <Plus className="h-4 w-4 mr-2" />创建 Key
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>创建新的 API Key</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>名称</Label>
                <Input placeholder="例如 Production" value={newName} onChange={(e) => setNewName(e.target.value)} />
              </div>
              <Button className="w-full" onClick={createKey}>创建</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader><CardTitle>你的 API Keys</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>名称</TableHead>
                <TableHead>Key</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>最后使用</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keys.map((k) => (
                <TableRow key={k.id}>
                  <TableCell className="font-medium">{k.name}</TableCell>
                  <TableCell className="font-mono text-sm">{visible[k.id] ? k.key : maskKey(k.key)}</TableCell>
                  <TableCell>{k.createdAt}</TableCell>
                  <TableCell>{k.lastUsedAt ?? "从未使用"}</TableCell>
                  <TableCell className="text-right space-x-1">
                    <Button variant="ghost" size="icon" onClick={() => toggleVisible(k.id)}>
                      {visible[k.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => navigator.clipboard.writeText(k.key)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => deleteKey(k.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
