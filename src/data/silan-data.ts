export interface ConsoleModule {
  id: string;
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  latency: string;
  throughput: string;
  uptime: string;
  stack: string[];
  codeSnippet: string;
  pipelineSteps: { name: string; status: "active" | "verified"; metric: string }[];
}

export interface EngineeringPillar {
  id: string;
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string[];
  blueprintTitle: string;
  blueprintLines: { label: string; value: string; accent?: "blue" | "cyan" | "amber" }[];
}

export interface CaseStudy {
  slug: string;
  category: "Fintech" | "Agentic AI" | "Enterprise" | "Cloud";
  clientType: string;
  title: string;
  summary: string;
  architectureNote: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export const COMPANY_INFO = {
  name: "Silan Software",
  legalName: "Silan Software Pvt. Ltd.",
  founded: "August 28, 2020",
  cin: "U72900OR2020PTC033921",
  address:
    "2nd Floor, Plot No. 741, Jayadev Vihar (Opposite Bhagabati Temple), Nayapalli, Bhubaneswar, Odisha 751013, India",
  shortAddress: "Jayadev Vihar, Bhubaneswar, Odisha",
  phones: ["+91 9439202111", "0674-2361252"],
  emails: {
    general: "info@silansoftware.com",
    careers: "hr@silansoftware.com",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/100517337/",
    website: "https://www.silansoftware.com",
  },
  leadership: [
    {
      name: "Trilochan Tarai",
      role: "Co-Founder & Director",
      focus: "Enterprise Java Architecture, Distributed Systems & Engineering Strategy",
    },
    {
      name: "Rabindra Tarai",
      role: "Co-Founder & Director",
      focus: "Operations, Fintech Delivery & Institutional Partnerships",
    },
  ],
};

export const HERO_CONSOLE_MODULES: ConsoleModule[] = [
  {
    id: "fintech",
    label: "Fintech Rails",
    badge: "PAY-IN / PAYOUT / POS",
    title: "High-Throughput Payment & Settlement Core",
    subtitle:
      "Idempotent ledger pipelines, real-time webhook orchestration, and multi-gateway failover engineered for financial reliability.",
    latency: "18ms p99",
    throughput: "14,200 tx/m",
    uptime: "99.98%",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Kafka", "Redis"],
    codeSnippet: `@Transactional(isolation = SERIALIZABLE)
public SettlementReceipt settlePayout(PayoutCommand cmd) {
  var ledgerLock = idempotencyGuard.acquire(cmd.referenceId());
  var route = gatewayRouter.selectOptimalRail(cmd.amount(), cmd.rail());
  return ledgerEngine.commitAndDispatch(cmd, route, ledgerLock);
}`,
    pipelineSteps: [
      { name: "Idempotency & Signature Gate", status: "verified", metric: "1.4ms" },
      { name: "Dynamic Gateway Routing", status: "active", metric: "99.4% auth" },
      { name: "Double-Entry Ledger Commit", status: "verified", metric: "ACID locked" },
    ],
  },
  {
    id: "agentic-ai",
    label: "Agentic AI & RAG",
    badge: "LANGGRAPH + VECTOR RAG",
    title: "Autonomous Multi-Agent Enterprise Workflows",
    subtitle:
      "Domain-grounded Retrieval-Augmented Generation and stateful agent graphs that automate operations with strict human-in-the-loop guardrails.",
    latency: "420ms TTFT",
    throughput: "98.6% grounded",
    uptime: "SOC-ready",
    stack: ["Python", "LangGraph", "LangChain", "pgvector", "FastAPI"],
    codeSnippet: `graph = StateGraph(EnterpriseOpsState)
graph.add_node("retrieve_policy", hybrid_vector_retriever)
graph.add_node("verify_compliance", guardrail_evaluator)
graph.add_node("execute_erp_action", tool_dispatcher)
graph.add_conditional_edges("verify_compliance", route_approval)`,
    pipelineSteps: [
      { name: "Hybrid Semantic + BM25 Retrieval", status: "verified", metric: "top-k 0.94" },
      { name: "Agentic Tool Execution Graph", status: "active", metric: "3-step plan" },
      { name: "Citation & Policy Verification", status: "verified", metric: "0 hallucinations" },
    ],
  },
  {
    id: "enterprise-web",
    label: "Enterprise Core",
    badge: "NEXT.JS + SPRING CLOUD",
    title: "Full-Stack SaaS & Microservices Platforms",
    subtitle:
      "Resilient backend microservices paired with high-craft Next.js TypeScript interfaces designed for complex B2B operations and retail networks.",
    latency: "34ms Edge SSR",
    throughput: "120+ APIs",
    uptime: "99.95%",
    stack: ["Next.js", "TypeScript", "Spring Boot", "MERN", "Docker"],
    codeSnippet: `export async function syncBranchInventory(
  tenantId: string,
  payload: BranchSyncInput
): Promise<SyncResult> {
  return await serviceMesh.post<SyncResult>("/v2/ledger/sync", {
    headers: { "X-Tenant-Scope": tenantId },
    body: payload,
  });
}`,
    pipelineSteps: [
      { name: "Edge-Cached Next.js App Router", status: "verified", metric: "100 Lighthouse" },
      { name: "Spring Boot Microservice Mesh", status: "active", metric: "Auto-scaled" },
      { name: "Multi-Tenant RBAC & Audit Trail", status: "verified", metric: "Enforced" },
    ],
  },
  {
    id: "cloud-sec",
    label: "Cloud & Security",
    badge: "DEVSECOPS + QA",
    title: "Zero-Downtime Cloud & Security Hardening",
    subtitle:
      "Automated CI/CD pipelines, container orchestration, penetration testing, and 24/7 SLA reliability engineering for mission-critical apps.",
    latency: "< 45s deploy",
    throughput: "Zero downtime",
    uptime: "24/7 SLA",
    stack: ["AWS", "Kubernetes", "GitHub Actions", "OWASP", "Prometheus"],
    codeSnippet: `stages:
  - name: security-sast-dast
    run: owasp-scan --fail-on=high ./services
  - name: canary-rollout
    strategy: blue-green
    healthcheck: /actuator/health/readiness`,
    pipelineSteps: [
      { name: "SAST / OWASP Vulnerability Gate", status: "verified", metric: "0 critical" },
      { name: "Blue-Green Container Rollout", status: "active", metric: "3 replicas" },
      { name: "Telemetry & Anomaly Alerting", status: "verified", metric: "Live metrics" },
    ],
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    id: "architect",
    step: "01",
    title: "System Architecture & AI Discovery",
    tagline: "De-risk complex builds before writing a single line of production code.",
    description:
      "We map domain boundaries, financial compliance constraints, database schemas, and AI retrieval feasibility into an actionable engineering blueprint.",
    deliverables: [
      "Domain-Driven Microservice Boundaries",
      "RAG & Agentic Feasibility Benchmarks",
      "Security, RBAC & Data Governance Spec",
      "Cloud Topology & Cost Modeling",
    ],
    stack: ["OpenAPI 3.1", "C4 Modeling", "pgvector", "Kafka"],
    blueprintTitle: "ARCHITECTURE_BLUEPRINT.SPEC",
    blueprintLines: [
      { label: "Domain Pattern", value: "Event-Driven Modular Monolith -> Microservices", accent: "blue" },
      { label: "Data Integrity", value: "ACID Double-Entry Ledger + Read Replicas", accent: "cyan" },
      { label: "AI Grounding", value: "Hybrid Vector + Metadata Filtering (Strict ACL)", accent: "amber" },
      { label: "Target SLA", value: "99.95%+ Multi-AZ Availability", accent: "blue" },
    ],
  },
  {
    id: "build",
    step: "02",
    title: "Full-Stack Product Engineering",
    tagline: "Battle-tested Java Spring Boot backends meet fluid Next.js interfaces.",
    description:
      "Our product squads ship enterprise web platforms, multi-branch ERP/billing systems, and customer-facing SaaS portals built for longevity and speed.",
    deliverables: [
      "Java / Spring Boot Distributed Backends",
      "Next.js + TypeScript Design Systems",
      "MERN & High-Velocity API Integrations",
      "Multi-Branch Inventory, Billing & POS Sync",
    ],
    stack: ["Java 21", "Spring Boot", "Next.js", "TypeScript", "PostgreSQL"],
    blueprintTitle: "PRODUCT_DELIVERY.STREAM",
    blueprintLines: [
      { label: "Backend Core", value: "Spring Boot 3 + Reactive WebFlux / Virtual Threads", accent: "blue" },
      { label: "Frontend Craft", value: "Next.js App Router + Strict TypeScript", accent: "cyan" },
      { label: "State & Cache", value: "Redis Cluster + Optimistic UI Sync", accent: "amber" },
      { label: "Release Cadence", value: "Weekly Production Increments + Staging Previews", accent: "blue" },
    ],
  },
  {
    id: "automate",
    step: "03",
    title: "Agentic AI & Workflow Automation",
    tagline: "Turn fragmented enterprise data into autonomous, auditable execution.",
    description:
      "Beyond simple chatbots—we engineer stateful LangGraph agents and private RAG pipelines that query internal systems, reconcile tickets, and cut manual bottlenecks.",
    deliverables: [
      "Private Enterprise RAG Assistants",
      "LangGraph Multi-Agent Orchestration",
      "Automated Document & Invoice Extraction",
      "Human-in-the-Loop Guardrails & Evals",
    ],
    stack: ["LangGraph", "LangChain", "Python", "FastAPI", "Vector DB"],
    blueprintTitle: "AGENT_ORCHESTRATOR.GRAPH",
    blueprintLines: [
      { label: "Retrieval Layer", value: "Chunked Hybrid Embeddings + Reranker", accent: "cyan" },
      { label: "Tool Runtime", value: "Sandboxed ERP / CRM / DB Tool Calling", accent: "blue" },
      { label: "Evaluation", value: "Automated Faithfulness & Latency Scoring", accent: "amber" },
      { label: "Deployment", value: "VPC-Isolated or Sovereign On-Prem Ready", accent: "cyan" },
    ],
  },
  {
    id: "fintech",
    step: "04",
    title: "Fintech Rails & Security Hardening",
    tagline: "Precision financial engineering with zero tolerance for reconciliation drift.",
    description:
      "From pay-in/payout orchestration and POS terminal integrations to OWASP security testing and ongoing SLA maintenance, we protect every transaction.",
    deliverables: [
      "Pay-In / Payout Orchestration APIs",
      "POS & Retail Payment Terminal Bridges",
      "Automated Reconciliation & Settlement",
      "Security Audits, Load Testing & 24/7 SLA",
    ],
    stack: ["Spring Security", "AES-256 / TLS", "Docker", "Kubernetes", "Grafana"],
    blueprintTitle: "FINTECH_GUARDRAILS.AUDIT",
    blueprintLines: [
      { label: "Transaction Safety", value: "Idempotency Keys + Distributed Locking", accent: "amber" },
      { label: "Webhook Resilience", value: "Exponential Backoff + Dead-Letter Replay", accent: "blue" },
      { label: "Compliance Prep", value: "Encrypted PII Vault + Immutable Audit Logs", accent: "cyan" },
      { label: "Observability", value: "OpenTelemetry Tracing + Real-Time Alerts", accent: "blue" },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "fintech-payin-payout-engine",
    category: "Fintech",
    clientType: "Financial Services & Merchant Network",
    title: "Unified Pay-In, Payout & POS Settlement Platform",
    summary:
      "Engineered a fault-tolerant payment orchestration backend integrating multiple banking rails, POS terminals, and automated T+0/T+1 merchant ledger reconciliation.",
    architectureNote:
      "Java Spring Boot microservices backed by idempotent PostgreSQL ledgers, Redis distributed locks, and real-time webhook verification pipelines.",
    metrics: [
      { label: "Reconciliation Drift", value: "0.00%" },
      { label: "P99 API Latency", value: "18ms" },
      { label: "Settlement Speed", value: "4.5x Faster" },
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "POS SDK"],
  },
  {
    slug: "agentic-rag-operations-copilot",
    category: "Agentic AI",
    clientType: "Enterprise Operations Team",
    title: "Private RAG & Agentic Workflow Automation Suite",
    summary:
      "Replaced fragmented manual policy lookups and ticket triage with a citation-backed LangGraph assistant connected securely to internal SOPs, ERPs, and SQL reporting.",
    architectureNote:
      "Hybrid vector + keyword retrieval over private documents with role-based access filtering and deterministic validation before tool execution.",
    metrics: [
      { label: "Manual Ops Saved", value: "62%" },
      { label: "Grounded Accuracy", value: "98.6%" },
      { label: "Avg Resolution", value: "< 12 sec" },
    ],
    stack: ["Python", "LangGraph", "LangChain", "pgvector", "Next.js"],
  },
  {
    slug: "vedic-care-retail-erp",
    category: "Enterprise",
    clientType: "Healthcare & Retail Chain (Vedic Care)",
    title: "Multi-Store Inventory, Billing & Supply Chain Suite",
    summary:
      "Built an integrated pharmacy and retail operations platform unifying high-speed GST billing, batch expiry tracking, vendor procurement, and centralized analytics.",
    architectureNote:
      "Offline-resilient billing edge synced to a centralized Spring Boot cloud ledger and executive Next.js reporting dashboard.",
    metrics: [
      { label: "Checkout Throughput", value: "3x Faster" },
      { label: "Stock Expiry Loss", value: "-38%" },
      { label: "Sync Reliability", value: "99.9%" },
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL", "REST APIs"],
  },
  {
    slug: "cloud-microservices-modernization",
    category: "Cloud",
    clientType: "Growth-Stage B2B SaaS",
    title: "Legacy Monolith to Cloud-Native Microservices",
    summary:
      "Decomposed a bottlenecked legacy portal into containerized Spring Boot services and a TypeScript Next.js frontend with automated CI/CD and zero-downtime blue-green deploys.",
    architectureNote:
      "Strangler-fig incremental migration, automated OWASP security gates, and OpenTelemetry observability dashboards.",
    metrics: [
      { label: "Deploy Frequency", value: "12x Higher" },
      { label: "Infra Cost", value: "-31%" },
      { label: "System Uptime", value: "99.98%" },
    ],
    stack: ["Next.js", "TypeScript", "Docker", "Kubernetes", "AWS"],
  },
];

export const ACADEMIC_PARTNERS = [
  "VIT-AP University",
  "IMIT Cuttack",
  "Synergy Institute of Technology",
  "Aryan Institute of Engineering",
  "MIT School of Biotechnology",
  "Rajdhani Engineering College",
  "BCET Balasore",
  "GIET Ghangapatna",
];

export const TALENT_TRACKS = [
  {
    title: "Java Full Stack & Microservices",
    focus: "Spring Boot, REST APIs, Microservices, React/Next.js, Production Deployment",
    level: "Industry Engineering Track",
  },
  {
    title: "Agentic AI & GenAI Systems",
    focus: "LangChain, LangGraph, RAG Pipelines, Vector Databases, Tool-Calling Agents",
    level: "Applied AI Lab",
  },
  {
    title: "Python, Data Science & ML",
    focus: "FastAPI, Predictive Modeling, Data Pipelines, Production Inference",
    level: "Applied Data Track",
  },
  {
    title: "DSA & Systems Foundations",
    focus: "Algorithms, System Design, Clean Code, Real-Project Internships",
    level: "Core Engineering",
  },
];
