// Typed static mock data for the RelayOps landing page.

export type DeliveryStatus = 200 | 500;

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export interface WebhookEvent {
  id: string;
  deliveryId: string;
  type: string;
  source: string;
  method: "POST";
  endpoint: string;
  status: DeliveryStatus;
  latencyMs: number;
  timestamp: string;
  attempts: number;
  error?: string;
  headers: Record<string, string>;
  payload: JsonValue;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface EdgeRegion {
  code: string;
  city: string;
  p50: number;
}

export type BentoId = "stream" | "replay" | "inspect" | "edge";

export interface BentoItem {
  id: BentoId;
  kicker: string;
  title: string;
  description: string;
}

export type LineTone = "prompt" | "default" | "muted" | "ok" | "fail" | "accent";

export interface PreviewLine {
  text: string;
  tone: LineTone;
}

export interface WorkflowStep {
  id: string;
  title: string;
  summary: string;
  filename: string;
  lines: PreviewLine[];
}

export interface PricingTier {
  name: string;
  monthly: number | null;
  blurb: string;
  quota: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

export interface Faq {
  q: string;
  a: string;
}

export const navLinks: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

/** Rolling window used by the inspector to compute a realistic delivery rate. */
export const deliveryWindow = {
  label: "last 60m",
  baselineDelivered: 46,
};

export const edgeRegions: EdgeRegion[] = [
  { code: "iad1", city: "Washington, D.C.", p50: 12 },
  { code: "fra1", city: "Frankfurt", p50: 17 },
  { code: "sin1", city: "Singapore", p50: 24 },
  { code: "gru1", city: "São Paulo", p50: 31 },
  { code: "syd1", city: "Sydney", p50: 38 },
];

const baseHeaders = (event: string, delivery: string, sig: string, key: string) => ({
  "content-type": "application/json",
  "user-agent": "RelayOps/2.4 (+https://relayops.dev)",
  "x-relayops-event": event,
  "x-relayops-delivery": delivery,
  "x-relayops-signature": sig,
  "idempotency-key": key,
});

export const webhookEvents: WebhookEvent[] = [
  {
    id: "evt_3PqL9x2Ka8",
    deliveryId: "dlv_01JD8K2MZ4",
    type: "payment.completed",
    source: "stripe",
    method: "POST",
    endpoint: "https://api.acme.dev/webhooks/payments",
    status: 200,
    latencyMs: 42,
    timestamp: "14:32:08.412 UTC",
    attempts: 1,
    headers: baseHeaders(
      "payment.completed",
      "dlv_01JD8K2MZ4",
      "t=1764772328,v1=5f2c09e1…a91e",
      "idk_7c1e4b90",
    ),
    payload: {
      id: "evt_3PqL9x2Ka8",
      type: "payment.completed",
      created: 1764772328,
      data: {
        object: {
          id: "pi_3PqL9wHk21",
          amount: 12900,
          currency: "usd",
          customer: "cus_R2x8LmQa",
          status: "succeeded",
          livemode: true,
        },
      },
    },
  },
  {
    id: "evt_8Hn2Vb7Ue1",
    deliveryId: "dlv_01JD8K3A9P",
    type: "invoice.created",
    source: "stripe",
    method: "POST",
    endpoint: "https://billing.acme.dev/hooks/invoices",
    status: 200,
    latencyMs: 38,
    timestamp: "14:32:11.087 UTC",
    attempts: 1,
    headers: baseHeaders(
      "invoice.created",
      "dlv_01JD8K3A9P",
      "t=1764772331,v1=a03d7f12…4c6b",
      "idk_1b9f2e07",
    ),
    payload: {
      id: "evt_8Hn2Vb7Ue1",
      type: "invoice.created",
      created: 1764772331,
      data: {
        object: {
          id: "in_1QbX0aHk88",
          customer: "cus_R2x8LmQa",
          amount_due: 7900,
          currency: "usd",
          due_date: 1767364331,
          lines: [{ price: "price_growth_monthly", quantity: 1 }],
        },
      },
    },
  },
  {
    id: "evt_5Tz4Qw9Lm3",
    deliveryId: "dlv_01JD8K4F2C",
    type: "order.updated",
    source: "shopify",
    method: "POST",
    endpoint: "https://api.acme.dev/webhooks/orders",
    status: 500,
    latencyMs: 1284,
    timestamp: "14:32:14.530 UTC",
    attempts: 3,
    error: "500 Internal Server Error: TypeError: Cannot read properties of undefined (reading 'sku')",
    headers: baseHeaders(
      "order.updated",
      "dlv_01JD8K4F2C",
      "t=1764772334,v1=e81b44c0…17d2",
      "idk_9a4c6d31",
    ),
    payload: {
      id: 5921048376,
      event: "order.updated",
      order_number: 18241,
      financial_status: "paid",
      fulfillment_status: "partial",
      total_price: "184.00",
      currency: "USD",
      line_items: [
        { id: 13981, sku: "RLY-TEE-BLK-M", quantity: 2 },
        { id: 13982, sku: null, quantity: 1 },
      ],
    },
  },
  {
    id: "evt_2Rk7Np4Ys6",
    deliveryId: "dlv_01JD8K5H7T",
    type: "customer.created",
    source: "clerk",
    method: "POST",
    endpoint: "https://api.acme.dev/webhooks/customers",
    status: 200,
    latencyMs: 27,
    timestamp: "14:32:19.902 UTC",
    attempts: 1,
    headers: baseHeaders(
      "customer.created",
      "dlv_01JD8K5H7T",
      "t=1764772339,v1=0c9e3a5b…b28f",
      "idk_3e8d0f55",
    ),
    payload: {
      type: "customer.created",
      object: "event",
      data: {
        id: "user_2pQx81LmZr",
        email: "maya@northwind.io",
        plan: "growth",
        email_verified: true,
        created_at: 1764772339902,
      },
    },
  },
  {
    id: "evt_9Wc1Fd5Gh2",
    deliveryId: "dlv_01JD8K6Q3R",
    type: "subscription.renewed",
    source: "stripe",
    method: "POST",
    endpoint: "https://billing.acme.dev/hooks/subscriptions",
    status: 200,
    latencyMs: 51,
    timestamp: "14:32:24.218 UTC",
    attempts: 1,
    headers: baseHeaders(
      "subscription.renewed",
      "dlv_01JD8K6Q3R",
      "t=1764772344,v1=77f1b2d8…e054",
      "idk_6f2a9c14",
    ),
    payload: {
      id: "evt_9Wc1Fd5Gh2",
      type: "subscription.renewed",
      data: {
        object: {
          id: "sub_1QbW7nHk40",
          customer: "cus_Lp0z3VdX",
          plan: "enterprise_annual",
          current_period_end: 1796308344,
          cancel_at_period_end: false,
        },
      },
    },
  },
  {
    id: "evt_4Jm8Xs3Ba7",
    deliveryId: "dlv_01JD8K7V6N",
    type: "payout.failed",
    source: "stripe",
    method: "POST",
    endpoint: "https://api.acme.dev/webhooks/payouts",
    status: 500,
    latencyMs: 3002,
    timestamp: "14:32:29.661 UTC",
    attempts: 3,
    error: "500 Internal Server Error: upstream connection reset (ECONNRESET) after 3002ms",
    headers: baseHeaders(
      "payout.failed",
      "dlv_01JD8K7V6N",
      "t=1764772349,v1=3b6d8e2f…90ac",
      "idk_8d5b1a72",
    ),
    payload: {
      id: "evt_4Jm8Xs3Ba7",
      type: "payout.failed",
      data: {
        object: {
          id: "po_1QbX4kHk19",
          amount: 482050,
          currency: "usd",
          failure_code: "account_closed",
          destination: "ba_1Pz9••••4417",
          arrival_date: 1764806400,
        },
      },
    },
  },
];

export const bentoItems: BentoItem[] = [
  {
    id: "stream",
    kicker: "01 / Observe",
    title: "Real-Time Stream",
    description:
      "Every inbound and outbound webhook lands in a live, filterable stream with status, latency, and source the moment it is sent.",
  },
  {
    id: "replay",
    kicker: "02 / Recover",
    title: "One-Click Replay",
    description:
      "Re-deliver any failed event with its original headers and idempotency key. Single events or 10,000 at once.",
  },
  {
    id: "inspect",
    kicker: "03 / Debug",
    title: "Payload Inspection",
    description:
      "Query payloads with JSONPath, diff retries side by side, and redact sensitive fields before they are stored.",
  },
  {
    id: "edge",
    kicker: "04 / Route",
    title: "Sub-50ms Edge Routing",
    description:
      "Events are accepted at the nearest of 18 edge regions and forwarded to your endpoint with a p99 overhead under 50ms.",
  },
];

export const workflowSteps: WorkflowStep[] = [
  {
    id: "01",
    title: "Connect Endpoint",
    summary: "Point any provider at a RelayOps URL. No SDK, no code changes, live in under a minute.",
    filename: "terminal",
    lines: [
      { text: "$ relayops endpoints create \\", tone: "prompt" },
      { text: "    --source stripe --forward https://api.acme.dev/webhooks", tone: "prompt" },
      { text: "", tone: "muted" },
      { text: "✓ Endpoint created       ep_01JD7ZQ4K2", tone: "ok" },
      { text: "✓ Ingest URL             https://in.relayops.dev/r/acme-stripe", tone: "ok" },
      { text: "✓ Signing secret         whsec_••••••••••••3f9a", tone: "ok" },
      { text: "", tone: "muted" },
      { text: "→ Listening on 18 edge regions · nearest: fra1 (17ms)", tone: "accent" },
    ],
  },
  {
    id: "02",
    title: "Inspect Failures",
    summary: "Failed deliveries surface instantly with the full request, response body, and retry history.",
    filename: "dlv_01JD8K7V6N",
    lines: [
      { text: "POST https://api.acme.dev/webhooks/payouts", tone: "default" },
      { text: "event   payout.failed       attempts  3/3", tone: "muted" },
      { text: "", tone: "muted" },
      { text: "#1  14:32:29.661   500   3002ms   ECONNRESET", tone: "fail" },
      { text: "#2  14:32:59.704   500   3001ms   ECONNRESET", tone: "fail" },
      { text: "#3  14:34:00.112   500   3002ms   ECONNRESET", tone: "fail" },
      { text: "", tone: "muted" },
      { text: "response  { \"error\": \"upstream connection reset\" }", tone: "muted" },
    ],
  },
  {
    id: "03",
    title: "Replay Instantly",
    summary: "Ship the fix, then replay one event or the whole failed batch with original headers intact.",
    filename: "terminal",
    lines: [
      { text: "$ relayops replay --status 500 --since 1h", tone: "prompt" },
      { text: "", tone: "muted" },
      { text: "Replaying 3 events with original idempotency keys…", tone: "muted" },
      { text: "↻ order.updated        200 OK   31ms   fra1", tone: "ok" },
      { text: "↻ payout.failed        200 OK   44ms   iad1", tone: "ok" },
      { text: "↻ invoice.paid         200 OK   28ms   fra1", tone: "ok" },
      { text: "", tone: "muted" },
      { text: "✓ 3/3 delivered · delivery rate 100.00%", tone: "accent" },
    ],
  },
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    monthly: 29,
    blurb: "For side projects and early-stage products shipping their first integrations.",
    quota: "100K events / mo",
    features: [
      "3 endpoints",
      "7-day payload retention",
      "Manual one-click replay",
      "Email failure alerts",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Growth",
    monthly: 79,
    blurb: "For product teams whose revenue depends on webhooks arriving every time.",
    quota: "2M events / mo",
    features: [
      "Unlimited endpoints",
      "30-day payload retention",
      "Bulk replay and auto-retry policies",
      "Slack, PagerDuty and webhook alerts",
      "10 team seats",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    monthly: null,
    blurb: "For platforms with compliance, residency, and volume requirements.",
    quota: "Unlimited volume",
    features: [
      "13-month retention and audit log",
      "SSO / SAML and SCIM provisioning",
      "Dedicated edge region and VPC peering",
      "99.99% uptime SLA",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export const faqs: Faq[] = [
  {
    q: "How does RelayOps capture webhooks without code changes?",
    a: "You swap the destination URL in your provider dashboard for a RelayOps ingest URL. We persist the raw request at the edge, return a 200 to the provider immediately, then forward the event to your real endpoint. Median added latency is 21ms.",
  },
  {
    q: "Are replays safe to run against production?",
    a: "Yes. Replays preserve the original body and idempotency key, re-sign the request with your endpoint secret, and add an x-relayops-replay header with the attempt number so your handler can detect and deduplicate them.",
  },
  {
    q: "What happens if my endpoint is down for hours?",
    a: "Events queue durably with exponential backoff for up to 72 hours. After the retry budget is exhausted they move to a dead-letter view where you can bulk replay them once your service recovers.",
  },
  {
    q: "How are payloads stored and secured?",
    a: "Payloads are encrypted with AES-256 at rest and TLS 1.3 in transit. Field-level redaction rules strip secrets before storage, and Enterprise workspaces can pin data to a single region (US, EU, or APAC).",
  },
  {
    q: "Can my endpoint verify that requests came from RelayOps?",
    a: "Every forwarded request carries an HMAC-SHA256 signature over the timestamp and body. Verification helpers ship for Node, Go, Python, and Ruby, and the original provider signature is passed through untouched.",
  },
];
