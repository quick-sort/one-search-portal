import { McpService, ApiKey, UsageRecord, UserProfile } from "./types";

export const mockServices: McpService[] = [
  {
    id: "web-search",
    name: "Web Search",
    description: "搜索互联网内容，返回结构化搜索结果",
    category: "Web",
    pricingModel: "per-call",
    price: 5,
    pricingUnit: "¥5 / 1000次",
    endpoints: [
      {
        method: "POST",
        path: "/v1/web/search",
        description: "执行网页搜索",
        parameters: [
          { name: "query", type: "string", required: true, description: "搜索关键词" },
          { name: "limit", type: "number", required: false, description: "返回结果数量，默认10" },
        ],
        exampleResponse: {
          results: [{ title: "Example", url: "https://example.com", snippet: "..." }],
          total: 100,
        },
      },
    ],
  },
  {
    id: "web-fetch",
    name: "Web Fetch",
    description: "抓取指定网页内容并解析为结构化数据",
    category: "Web",
    pricingModel: "per-call",
    price: 5,
    pricingUnit: "¥5 / 1000次",
    endpoints: [
      {
        method: "POST",
        path: "/v1/web/fetch",
        description: "抓取并解析网页",
        parameters: [
          { name: "url", type: "string", required: true, description: "目标URL" },
          { name: "format", type: "string", required: false, description: "输出格式: markdown | text | html" },
        ],
        exampleResponse: {
          title: "Example Page",
          content: "页面正文内容...",
          metadata: { author: "Author", publishedAt: "2026-01-01" },
        },
      },
    ],
  },
  {
    id: "paper-search",
    name: "Paper Search",
    description: "搜索学术论文，支持多数据库检索",
    category: "Academic",
    pricingModel: "per-call",
    price: 8,
    pricingUnit: "¥8 / 1000次",
    endpoints: [
      {
        method: "POST",
        path: "/v1/paper/search",
        description: "搜索学术论文",
        parameters: [
          { name: "query", type: "string", required: true, description: "搜索关键词" },
          { name: "year_from", type: "number", required: false, description: "起始年份" },
          { name: "year_to", type: "number", required: false, description: "截止年份" },
        ],
        exampleResponse: {
          papers: [{ title: "Paper Title", authors: ["Author A"], year: 2025, doi: "10.1234/xxx" }],
          total: 50,
        },
      },
    ],
  },
  {
    id: "paper-fetch",
    name: "Paper Fetch",
    description: "获取论文详情，包括摘要、引用等",
    category: "Academic",
    pricingModel: "per-call",
    price: 8,
    pricingUnit: "¥8 / 1000次",
    endpoints: [
      {
        method: "POST",
        path: "/v1/paper/fetch",
        description: "获取论文详细信息",
        parameters: [
          { name: "doi", type: "string", required: true, description: "论文DOI" },
        ],
        exampleResponse: {
          title: "Paper Title",
          abstract: "论文摘要...",
          authors: [{ name: "Author A", affiliation: "University" }],
          references: 42,
        },
      },
    ],
  },
  {
    id: "data-search",
    name: "Data Search",
    description: "在订阅数据集中进行结构化搜索",
    category: "Data",
    pricingModel: "subscription",
    price: 99,
    pricingUnit: "¥99 / 数据集·月",
    endpoints: [
      {
        method: "POST",
        path: "/v1/data/search",
        description: "在数据集中搜索",
        parameters: [
          { name: "dataset_id", type: "string", required: true, description: "数据集ID" },
          { name: "query", type: "string", required: true, description: "搜索条件" },
          { name: "filters", type: "object", required: false, description: "过滤条件" },
        ],
        exampleResponse: {
          records: [{ id: "rec_001", fields: { name: "Sample", value: 42 } }],
          total: 1000,
        },
      },
    ],
  },
  {
    id: "data-fetch",
    name: "Data Fetch",
    description: "从订阅数据集中获取指定记录详情",
    category: "Data",
    pricingModel: "subscription",
    price: 99,
    pricingUnit: "¥99 / 数据集·月",
    endpoints: [
      {
        method: "POST",
        path: "/v1/data/fetch",
        description: "获取数据记录详情",
        parameters: [
          { name: "dataset_id", type: "string", required: true, description: "数据集ID" },
          { name: "record_id", type: "string", required: true, description: "记录ID" },
        ],
        exampleResponse: {
          id: "rec_001",
          fields: { name: "Sample Record", value: 42, tags: ["tag1", "tag2"] },
          updatedAt: "2026-04-01T00:00:00Z",
        },
      },
    ],
  },
];

export const mockApiKeys: ApiKey[] = [
  { id: "1", name: "Production", key: "mcp_sk_prod_xxxxxxxxxxxx", createdAt: "2026-03-01", lastUsedAt: "2026-04-20" },
  { id: "2", name: "Development", key: "mcp_sk_dev_xxxxxxxxxxxx", createdAt: "2026-04-10", lastUsedAt: null },
];

export const mockUsage: UsageRecord[] = [
  { serviceId: "web-search", serviceName: "Web Search", date: "2026-04-20", calls: 1520, cost: 7.6 },
  { serviceId: "web-fetch", serviceName: "Web Fetch", date: "2026-04-20", calls: 830, cost: 4.15 },
  { serviceId: "paper-search", serviceName: "Paper Search", date: "2026-04-20", calls: 200, cost: 1.6 },
  { serviceId: "web-search", serviceName: "Web Search", date: "2026-04-19", calls: 2100, cost: 10.5 },
  { serviceId: "web-fetch", serviceName: "Web Fetch", date: "2026-04-19", calls: 950, cost: 4.75 },
  { serviceId: "paper-search", serviceName: "Paper Search", date: "2026-04-19", calls: 310, cost: 2.48 },
];

export const mockUser: UserProfile = {
  id: "user_001",
  email: "user@example.com",
  name: "Demo User",
  balance: 256.5,
  subscriptions: [
    { serviceId: "data-search", datasetId: "ds_finance", expiresAt: "2026-05-01" },
  ],
};

// Mock API client - 模拟外部 API 调用
export const api = {
  getServices: async (): Promise<McpService[]> => {
    await delay(300);
    return mockServices;
  },
  getService: async (id: string): Promise<McpService | undefined> => {
    await delay(200);
    return mockServices.find((s) => s.id === id);
  },
  getApiKeys: async (): Promise<ApiKey[]> => {
    await delay(200);
    return mockApiKeys;
  },
  getUsage: async (): Promise<UsageRecord[]> => {
    await delay(300);
    return mockUsage;
  },
  getUser: async (): Promise<UserProfile> => {
    await delay(200);
    return mockUser;
  },
  callEndpoint: async (path: string, params: Record<string, unknown>) => {
    await delay(500);
    const service = mockServices.find((s) => s.endpoints.some((e) => e.path === path));
    const endpoint = service?.endpoints.find((e) => e.path === path);
    return { status: 200, data: endpoint?.exampleResponse ?? { message: "ok" }, params };
  },
};

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
