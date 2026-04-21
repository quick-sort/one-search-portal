export type PricingModel = "per-call" | "subscription";

export interface McpService {
  id: string;
  name: string;
  description: string;
  category: string;
  pricingModel: PricingModel;
  // per-call: price per 1000 calls; subscription: monthly price per dataset
  price: number;
  pricingUnit: string;
  endpoints: McpEndpoint[];
}

export interface McpEndpoint {
  method: string;
  path: string;
  description: string;
  parameters: EndpointParam[];
  exampleResponse: Record<string, unknown>;
}

export interface EndpointParam {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdAt: string;
  lastUsedAt: string | null;
}

export interface UsageRecord {
  serviceId: string;
  serviceName: string;
  date: string;
  calls: number;
  cost: number;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  balance: number;
  subscriptions: { serviceId: string; datasetId: string; expiresAt: string }[];
}
