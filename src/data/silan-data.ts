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

export interface ProductSpec {
  slug: string;
  id: string;
  name: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  href: string;
  metrics: { label: string; value: string }[];
  modules: string[];
  aiCapabilities: string[];
  stack: string[];
  flowNodes: { title: string; detail: string }[];
}

export interface ServiceSpec {
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  href: string;
  metrics: { label: string; value: string }[];
  deliverables: string[];
  topology: { name: string; tech: string }[];
  stack: string[];
}

export interface CaseStudy {
  slug: string;
  category: "Agentic AI" | "Hospital Automation" | "Asset & Ops" | "Cloud";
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
    blog: "https://javabytrilochan.blogspot.com/",
  },
  leadership: [
    {
      name: "Trilochan Tarai",
      role: "Co-Founder & Director",
      focus: "Agentic AI Systems, Enterprise Java Architecture & Distributed Systems",
    },
    {
      name: "Rabindra Tarai",
      role: "Co-Founder & Director",
      focus: "Enterprise Operations, Product Delivery & Institutional Partnerships",
    },
  ],
};

export const PRODUCTS_DATA: ProductSpec[] = [
  {
    slug: "hospital-management",
    id: "hospital",
    name: "Hospital Management & Automation",
    shortTitle: "Hospital Management",
    badge: "HEALTHCARE ERP · AI TRIAGE",
    tagline: "End-to-end clinical, pharmacy, diagnostics & automated patient workflows.",
    description:
      "An intelligent hospital operating system unifying OPD/IPD admissions, electronic medical records (EMR), lab diagnostics, pharmacy inventory, automated discharge summaries, and AI-assisted patient triage.",
    href: "/products/hospital-management",
    metrics: [
      { label: "Patient Check-In", value: "3.2x Faster" },
      { label: "Discharge Automation", value: "74% Faster" },
      { label: "System Uptime", value: "99.98%" },
    ],
    modules: [
      "OPD / IPD Admission, Bed & Ward Allocation",
      "Unified EMR, Diagnostics & Lab Result Sync",
      "Pharmacy Stock, Batch Expiry & GST Billing",
      "AI Clinical Summary & Appointment Triage Agents",
    ],
    aiCapabilities: [
      "Automated patient intake & intelligent slot scheduling",
      "Agentic RAG copilot for doctor notes and discharge prep",
      "Real-time pharmacy low-stock & expiry prediction alerts",
    ],
    stack: ["Next.js", "TypeScript", "Java 21", "Spring Boot", "LangGraph", "PostgreSQL"],
    flowNodes: [
      { title: "Patient Intake", detail: "OPD / Triage Queue" },
      { title: "Clinical AI Core", detail: "EMR + Lab Sync" },
      { title: "Pharmacy & Billing", detail: "Automated Discharge" },
    ],
  },
  {
    slug: "asset-management",
    id: "asset",
    name: "Asset Management",
    shortTitle: "Asset Management",
    badge: "ENTERPRISE IT & HARDWARE OPS",
    tagline: "Real-time lifecycle tracking, QR/RFID tagging, audits & maintenance alerts.",
    description:
      "Centralized enterprise asset intelligence covering procurement, employee allocation, depreciation tracking, preventative maintenance schedules, and instant audit compliance across distributed offices.",
    href: "/products/asset-management",
    metrics: [
      { label: "Audit Time Saved", value: "68%" },
      { label: "Ghost Asset Loss", value: "-45%" },
      { label: "Multi-Site Sync", value: "Real-Time" },
    ],
    modules: [
      "QR / Barcode Tagging & Mobile Verification",
      "Custody Chain, Assignment & Return Workflows",
      "Preventative Maintenance & Warranty Renewals",
      "Automated Depreciation & Compliance Audit Reports",
    ],
    aiCapabilities: [
      "Predictive maintenance & hardware failure alerts",
      "Natural-language asset inventory & utilization queries",
      "Automated vendor renewal & procurement reminders",
    ],
    stack: ["Next.js", "TypeScript", "Spring Boot", "PostgreSQL", "Redis", "Docker"],
    flowNodes: [
      { title: "Asset Registry", detail: "QR / Tag Provisioning" },
      { title: "Custody & Usage", detail: "Department Tracking" },
      { title: "Lifecycle AI", detail: "Maintenance & Audits" },
    ],
  },
  {
    slug: "attendance-management",
    id: "attendance",
    name: "Attendance Management",
    shortTitle: "Attendance Management",
    badge: "WORKFORCE · GEO-FENCE & BIOMETRIC",
    tagline: "Smart shift scheduling, biometric/geo check-ins, leave approvals & payroll exports.",
    description:
      "A resilient workforce attendance platform built for distributed offices, campuses, and hospitals—combining biometric device sync, geo-fenced mobile check-ins, shift rosters, and instant leave workflows.",
    href: "/products/attendance-management",
    metrics: [
      { label: "Roster Processing", value: "< 1.5 sec" },
      { label: "Biometric Sync", value: "99.95%" },
      { label: "Manual HR Effort", value: "-60%" },
    ],
    modules: [
      "Biometric Hardware & Geo-Fenced Mobile Check-In",
      "Dynamic Shift Rosters & Overtime Rule Engine",
      "Multi-Level Leave, Comp-Off & Holiday Workflows",
      "Automated Timesheet & Payroll-Ready CSV/API Exports",
    ],
    aiCapabilities: [
      "Automated anomaly detection on shift gaps & late patterns",
      "Smart shift coverage suggestions for hospitals & teams",
      "Conversational HR policy & leave balance assistant",
    ],
    stack: ["Next.js", "TypeScript", "Java", "Spring Boot", "MySQL", "REST APIs"],
    flowNodes: [
      { title: "Check-In Edge", detail: "Biometric + Geo App" },
      { title: "Roster Engine", detail: "Shift & Leave Rules" },
      { title: "Analytics Export", detail: "Real-Time Reports" },
    ],
  },
];

export const SERVICES_DATA: ServiceSpec[] = [
  {
    slug: "agentic-ai-automation",
    title: "Agentic AI & Enterprise Automation",
    badge: "LANGGRAPH · RAG · AUTONOMOUS OPS",
    tagline: "Stateful multi-agent workflows and private RAG wired into your operations.",
    description:
      "We build production-grade Agentic AI systems that go beyond chat—automating clinical summaries, document triage, ERP actions, and internal knowledge search with deterministic guardrails.",
    href: "/services/agentic-ai-automation",
    metrics: [
      { label: "Grounded Accuracy", value: "98.6%" },
      { label: "First Token", value: "420ms" },
      { label: "Manual Ops Saved", value: "62%" },
    ],
    deliverables: [
      "Private enterprise RAG over SOPs, PDFs & databases",
      "LangGraph multi-agent orchestration with human-in-the-loop gates",
      "Automated document, invoice & medical record extraction",
      "Evaluation harnesses for groundedness, latency & access control",
    ],
    topology: [
      { name: "Hybrid Retrieval", tech: "pgvector + BM25" },
      { name: "LangGraph State", tech: "Tool Guardrails" },
      { name: "Citation Eval", tech: "FastAPI + ACL" },
    ],
    stack: ["Python", "LangGraph", "LangChain", "pgvector", "FastAPI"],
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    badge: "NEXT.JS · TYPESCRIPT · REACT",
    tagline: "High-craft web platforms and SaaS portals engineered for speed and clarity.",
    description:
      "Modern full-stack web applications powered by Next.js, TypeScript, and scalable cloud APIs—delivering sub-50ms edge rendering, role-based access control, and resilient user experiences.",
    href: "/services/web-application-development",
    metrics: [
      { label: "Edge SSR UI", value: "34ms" },
      { label: "Lighthouse", value: "99+" },
      { label: "Target Uptime", value: "99.98%" },
    ],
    deliverables: [
      "Next.js App Router & strict TypeScript web portals",
      "Interactive operational dashboards & analytics suites",
      "Multi-tenant RBAC, SSO & partner REST/GraphQL APIs",
      "Accessible, responsive UI systems built with Tailwind CSS",
    ],
    topology: [
      { name: "Edge Portal", tech: "Next.js + TS" },
      { name: "API Gateway", tech: "REST / GraphQL" },
      { name: "Cache Layer", tech: "Redis + CDN" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    badge: "CROSS-PLATFORM · OFFLINE-READY",
    tagline: "Reliable iOS & Android applications for field teams, patients, and workforce ops.",
    description:
      "Production mobile applications built for geo-fenced attendance, QR asset audits, hospital patient portals, and real-time operational notifications with offline-first sync.",
    href: "/services/mobile-application-development",
    metrics: [
      { label: "Sync Reliability", value: "99.9%" },
      { label: "Crash-Free", value: "99.95%" },
      { label: "Offline Queue", value: "Auto-Sync" },
    ],
    deliverables: [
      "Cross-platform iOS & Android apps with native performance",
      "QR/Barcode scanning, geo-fencing & push notifications",
      "Offline-resilient local storage with background cloud sync",
      "Secure biometric sign-in & encrypted token storage",
    ],
    topology: [
      { name: "Mobile Client", tech: "React Native" },
      { name: "Sync Bridge", tech: "Offline Queue" },
      { name: "Cloud Backend", tech: "Spring / Node" },
    ],
    stack: ["React Native", "TypeScript", "REST APIs", "Push Notifications", "SQLite"],
  },
  {
    slug: "enterprise-application-development",
    title: "Enterprise Application Development",
    badge: "JAVA 21 · SPRING BOOT · CLOUD",
    tagline: "Mission-critical ERP, microservices & cloud modernization built to scale.",
    description:
      "Distributed Java Spring Boot backends, legacy monolith modernization, automated CI/CD pipelines, and OWASP security hardening for hospitals, retail networks, and growing enterprises.",
    href: "/services/enterprise-application-development",
    metrics: [
      { label: "APIs Shipped", value: "120+" },
      { label: "Deploy Speed", value: "< 45s" },
      { label: "SLA Coverage", value: "24/7" },
    ],
    deliverables: [
      "Java 21 & Spring Boot microservice architectures",
      "Legacy monolith strangler-fig cloud modernization",
      "Docker & Kubernetes blue-green CI/CD pipelines",
      "SAST/DAST security testing & OpenTelemetry monitoring",
    ],
    topology: [
      { name: "Spring Mesh", tech: "Java 21 + Kafka" },
      { name: "Data Core", tech: "PostgreSQL + Redis" },
      { name: "DevSecOps", tech: "K8s + Grafana" },
    ],
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
  },
];

export const HERO_CONSOLE_MODULES: ConsoleModule[] = [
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
    id: "hospital",
    label: "Hospital Automation",
    badge: "HEALTHCARE ERP + AI",
    title: "Hospital Management & Clinical Automation",
    subtitle:
      "Unified OPD/IPD admissions, EMR, lab integration, pharmacy inventory, and AI-assisted discharge & triage workflows.",
    latency: "24ms API",
    throughput: "3.2x Check-In",
    uptime: "99.98%",
    stack: ["Next.js", "Java 21", "Spring Boot", "LangGraph", "PostgreSQL"],
    codeSnippet: `@Transactional
public DischargeSummary prepareClinicalHandoff(AdmissionId id) {
  var vitals = clinicalTimeline.fetchLatest(id);
  var labs = labIntegrator.getVerifiedPanels(id);
  return aiDischargeAgent.draftWithCitations(vitals, labs);
}`,
    pipelineSteps: [
      { name: "OPD / IPD & EMR Synchronization", status: "verified", metric: "Real-Time" },
      { name: "AI Clinical Summary & Triage", status: "active", metric: "74% faster" },
      { name: "Pharmacy Expiry & Billing Guard", status: "verified", metric: "Zero stockout" },
    ],
  },
  {
    id: "enterprise-web",
    label: "Asset & Attendance",
    badge: "ENTERPRISE OPS SUITE",
    title: "Asset Lifecycle & Workforce Attendance Platforms",
    subtitle:
      "QR-tagged enterprise asset auditing paired with geo-fenced & biometric shift attendance automation.",
    latency: "34ms Edge SSR",
    throughput: "68% Faster Audits",
    uptime: "99.95%",
    stack: ["Next.js", "TypeScript", "Spring Boot", "Redis", "MySQL"],
    codeSnippet: `export async function syncBranchOperations(
  branchId: string,
  payload: OpsSyncPayload
): Promise<SyncResult> {
  return await serviceMesh.post<SyncResult>("/v2/ops/sync", {
    headers: { "X-Branch-Scope": branchId },
    body: payload,
  });
}`,
    pipelineSteps: [
      { name: "QR / Biometric Edge Capture", status: "verified", metric: "99.95% sync" },
      { name: "Shift Roster & Custody Rules", status: "active", metric: "Auto-audited" },
      { name: "Multi-Branch Ops Analytics", status: "verified", metric: "Live metrics" },
    ],
  },
  {
    id: "cloud-sec",
    label: "Cloud & Security",
    badge: "DEVSECOPS + QA",
    title: "Zero-Downtime Cloud & Security Hardening",
    subtitle:
      "Automated CI/CD pipelines, container orchestration, OWASP security testing, and 24/7 SLA reliability engineering.",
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

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "hospital-management-automation-suite",
    category: "Hospital Automation",
    clientType: "Multi-Specialty Healthcare Network",
    title: "Hospital Management, EMR & AI Clinical Automation",
    summary:
      "Unified OPD/IPD intake, diagnostics, pharmacy stock control, and AI-assisted clinical discharge workflows—reducing patient wait times and manual documentation bottlenecks.",
    architectureNote:
      "Spring Boot clinical microservices paired with a Next.js nurse/doctor portal and a private LangGraph summarization pipeline.",
    metrics: [
      { label: "Check-In Speed", value: "3.2x Faster" },
      { label: "Discharge Prep", value: "-74% Time" },
      { label: "System Uptime", value: "99.98%" },
    ],
    stack: ["Java", "Spring Boot", "Next.js", "LangGraph", "PostgreSQL"],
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
    slug: "asset-and-attendance-enterprise-suite",
    category: "Asset & Ops",
    clientType: "Distributed Enterprise & Campus Ops",
    title: "Unified Enterprise Asset & Biometric Attendance Platform",
    summary:
      "Deployed QR-based hardware asset tracking alongside real-time biometric & geo-fenced shift attendance sync across distributed offices and teams.",
    architectureNote:
      "Offline-resilient mobile & biometric sync edge connected to a centralized Spring Boot operations core and executive Next.js dashboard.",
    metrics: [
      { label: "Audit Effort", value: "-68%" },
      { label: "Device Sync", value: "99.95%" },
      { label: "Ghost Asset Loss", value: "-45%" },
    ],
    stack: ["Next.js", "TypeScript", "Spring Boot", "Redis", "MySQL"],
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

export const ACADEMY_COURSES = [
  {
    id: "core-java-dsa",
    title: "Core Java with DSA",
    level: "Visual Foundations",
    chapters: "24 Visual Modules · 140+ Problems",
    focus: "OOP, Memory Stack/Heap, Arrays, Trees, Graphs & Dynamic Programming",
    langs: ["Java", "Python"],
  },
  {
    id: "spring-boot-nextjs",
    title: "Spring Boot, Microservices & Next.js",
    level: "Full-Stack Track",
    chapters: "18 Architecture Modules · 4 Live Projects",
    focus: "Spring Boot 3, REST APIs, Microservices, React / Next.js & Deployment",
    langs: ["Java", "TypeScript"],
  },
  {
    id: "python-data-ml",
    title: "Python Data Analytics & Machine Learning",
    level: "Applied Data Track",
    chapters: "20 Interactive Notebooks · Visual Pipelines",
    focus: "NumPy, Pandas, Feature Engineering, Supervised & Unsupervised ML",
    langs: ["Python"],
  },
  {
    id: "agentic-ai-python",
    title: "Agentic AI with Python",
    level: "Frontier AI Lab",
    chapters: "16 Agentic Labs · RAG + LangGraph",
    focus: "LangChain, LangGraph, Vector Databases, Tool-Calling & Guardrails",
    langs: ["Python"],
  },
];

export const INTERNSHIP_TRACKS = [
  {
    title: "Agentic AI & RAG Engineering",
    duration: "2 – 3 Months · Project-Based",
    focus: "Build production LLM apps, hybrid pgvector RAG, and stateful LangGraph workflows with mentor code reviews.",
  },
  {
    title: "Spring Boot, Microservices & Next.js",
    duration: "2 – 3 Months · Full-Stack",
    focus: "Architect scalable REST APIs, multi-tenant dashboards, and containerized cloud deployments.",
  },
  {
    title: "Core Java with DSA",
    duration: "6 – 8 Weeks · Systems Core",
    focus: "Master OOP design, algorithmic problem solving, memory models, and technical interview rigor.",
  },
  {
    title: "Python for Data Science & ML",
    duration: "2 – 3 Months · Applied ML",
    focus: "Clean real datasets, train predictive models, and ship FastAPI inference endpoints.",
  },
];
