import { useEffect, useState } from "react";
import { Link } from "wouter";

function LiveClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleString("es-ES", { timeZone: "UTC", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }) + " UTC");
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

function LevelDots({ level }: { level: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className={`w-5 h-1.5 rounded-full ${i <= level ? levelColor(level) : "bg-white/10"}`} />
      ))}
    </div>
  );
}

function levelColor(level: number) {
  if (level >= 5) return "bg-emerald-400";
  if (level >= 4) return "bg-sky-400";
  if (level >= 3) return "bg-amber-400";
  return "bg-gray-400";
}

const capabilities = [
  {
    icon: "fa-microchip", title: "Model Providers", level: "3.8",
    skills: [
      { name: "DeepSeek API", level: 4, desc: "Primary model for reasoning" },
      { name: "Mistral API", level: 3, desc: "Cost-effective alternatives" },
      { name: "OpenAI/ChatGPT", level: 3, desc: "Integration patterns" },
      { name: "Claude Cowork", level: 3, desc: "Desktop agent patterns" },
      { name: "Ollama", level: 2, desc: "Local model deployment" },
    ]
  },
  {
    icon: "fa-tools", title: "Frameworks & Tools", level: "3.5",
    skills: [
      { name: "OpenClaw Framework", level: 4, desc: "Agent orchestration core" },
      { name: "CrewAI", level: 3, desc: "Multi-agent coordination" },
      { name: "LangChain/LangGraph", level: 3, desc: "Workflow orchestration" },
      { name: "n8n Integration", level: 3, desc: "Automation workflows" },
      { name: "Google ADK", level: 2, desc: "Google Agent Development" },
    ]
  },
  {
    icon: "fa-cogs", title: "AI Engineering", level: "3.7",
    skills: [
      { name: "Chain of Thought", level: 5, desc: "Advanced reasoning patterns" },
      { name: "RAG Systems", level: 3, desc: "Retrieval-Augmented Generation" },
      { name: "Vector Databases", level: 3, desc: "Embeddings & similarity search" },
      { name: "LiteLLM", level: 4, desc: "Unified model interface" },
      { name: "AI Best Practices", level: 4, desc: "Engineering standards" },
    ]
  },
  {
    icon: "fa-chess-board", title: "Architecture & Strategy", level: "3.3",
    skills: [
      { name: "Solution Architecture", level: 3, desc: "System design patterns" },
      { name: "Multi-agent Orchestration", level: 3, desc: "Agent coordination" },
      { name: "Collaborative Systems", level: 3, desc: "Human-AI collaboration" },
      { name: "Business Strategy", level: 3, desc: "AI value proposition" },
      { name: "Software Engineering AI", level: 3, desc: "Development practices" },
    ]
  },
  {
    icon: "fa-shield-alt", title: "Governance", level: "3.0",
    skills: [
      { name: "Data Governance", level: 3, desc: "Data quality & lineage" },
      { name: "AI Governance", level: 3, desc: "Ethics & risk management" },
      { name: "Human-in-the-Loop Design", level: 3, desc: "Human oversight patterns" },
      { name: "ESG in AI Systems", level: 2, desc: "Sustainability & social impact" },
    ]
  },
  {
    icon: "fa-chart-line", title: "Business & Operations", level: "3.2",
    skills: [
      { name: "AI Value Design", level: 3, desc: "ROI identification" },
      { name: "Change Management AI", level: 3, desc: "Organizational adoption" },
      { name: "AIOps & FinOps", level: 3, desc: "Operations & cost optimization" },
    ]
  },
];

const infraMetrics = [
  { label: "VPS Uptime", value: "99.9%", pct: 99.9 },
  { label: "Memory Usage", value: "18%", pct: 18 },
  { label: "Disk Usage", value: "11%", pct: 11 },
  { label: "CPU Load", value: "0.03", pct: 3 },
];

const activeAgents = [
  { name: "Continuous Learning Engine", status: "ACTIVE (24/7)", statusColor: "text-emerald-400", progress: 85, label: "85% - Auto-learning" },
  { name: "Autonomous Task System", status: "ACTIVE (cron)", statusColor: "text-emerald-400", progress: 92, label: "92% - Task execution" },
  { name: "Health Monitor", status: "ACTIVE (hourly)", statusColor: "text-emerald-400", progress: 78, label: "78% - System checks" },
  { name: "Research Expert Agent", status: "BUILDING", statusColor: "text-amber-400", progress: 45, label: "45% - EOD today" },
  { name: "Newsletter Agent", status: "PLANNED", statusColor: "text-sky-400", progress: 15, label: "15% - 2-3 days" },
];

const securityItems = [
  { icon: "fa-check-circle", color: "text-emerald-400", title: "HTTPS Encryption", value: "Active", desc: "Let's Encrypt certificate" },
  { icon: "fa-check-circle", color: "text-emerald-400", title: "Firewall", value: "Enabled", desc: "UFW with minimal ports" },
  { icon: "fa-exclamation-triangle", color: "text-amber-400", title: "Drive Sync", value: "Limited", desc: "10 files/day policy" },
  { icon: "fa-check-circle", color: "text-emerald-400", title: "Data Governance", value: "Active", desc: "Framework implemented" },
];

const industryAgents = [
  {
    icon: "fa-university", name: "Finance", badge: "READY", badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", color: "border-l-blue-500",
    agents: [{ n: "Fraud Detection Agent", s: "Active", sc: "text-emerald-400" }, { n: "Compliance Monitor", s: "Building", sc: "text-amber-400" }, { n: "Investment Analyst", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "ROI Impact", v: "12M\u20AC" }, { n: "Time Reduction", v: "85%" }]
  },
  {
    icon: "fa-code-branch", name: "Fintech", badge: "READY", badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", color: "border-l-cyan-500",
    agents: [{ n: "Payment Processing", s: "Active", sc: "text-emerald-400" }, { n: "Risk Assessment", s: "Building", sc: "text-amber-400" }, { n: "Customer Insights", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "Cost Reduction", v: "65%" }, { n: "Customer Satisfaction", v: "+40%" }]
  },
  {
    icon: "fa-bolt", name: "Energy", badge: "READY", badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", color: "border-l-amber-500",
    agents: [{ n: "Grid Optimization", s: "Active", sc: "text-emerald-400" }, { n: "Predictive Maintenance", s: "Building", sc: "text-amber-400" }, { n: "Energy Trading", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "Efficiency Gain", v: "22%" }, { n: "Downtime Reduction", v: "35%" }]
  },
  {
    icon: "fa-heartbeat", name: "Healthcare", badge: "BUILDING", badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30", color: "border-l-rose-500",
    agents: [{ n: "Diagnostic Assistant", s: "Building", sc: "text-amber-400" }, { n: "Patient Monitoring", s: "Planned", sc: "text-sky-400" }, { n: "Research Accelerator", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "Diagnostic Accuracy", v: "+28%" }, { n: "Time to Treatment", v: "-60%" }]
  },
  {
    icon: "fa-truck", name: "Supply Chain", badge: "BUILDING", badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30", color: "border-l-orange-500",
    agents: [{ n: "Demand Forecasting", s: "Building", sc: "text-amber-400" }, { n: "Route Optimization", s: "Planned", sc: "text-sky-400" }, { n: "Inventory Management", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "Cost Reduction", v: "18%" }, { n: "Delivery Time", v: "-25%" }]
  },
  {
    icon: "fa-flask", name: "Product R&D", badge: "BUILDING", badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30", color: "border-l-purple-500",
    agents: [{ n: "Research Expert", s: "Building", sc: "text-amber-400" }, { n: "Market Analysis", s: "Planned", sc: "text-sky-400" }, { n: "Prototype Testing", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "Time to Market", v: "-70%" }, { n: "Innovation Rate", v: "+45%" }]
  },
  {
    icon: "fa-users", name: "HR & Talent", badge: "BUILDING", badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/30", color: "border-l-pink-500",
    agents: [{ n: "Candidate Screening", s: "Building", sc: "text-amber-400" }, { n: "Skills Assessment", s: "Planned", sc: "text-sky-400" }, { n: "Learning Paths", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "Hiring Time", v: "-55%" }, { n: "Retention Rate", v: "+30%" }]
  },
  {
    icon: "fa-atom", name: "Quantum", badge: "FUTURE", badgeColor: "bg-sky-500/20 text-sky-400 border-sky-500/30", color: "border-l-indigo-500",
    agents: [{ n: "Algorithm Optimization", s: "Planned", sc: "text-sky-400" }, { n: "Simulation Assistant", s: "Planned", sc: "text-sky-400" }, { n: "Research Accelerator", s: "Planned", sc: "text-sky-400" }],
    metrics: [{ n: "Compute Efficiency", v: "1000x" }, { n: "Breakthrough Time", v: "-90%" }]
  },
];

const assetCategories = [
  {
    icon: "fa-brain", title: "Skills Library", count: "19 Skills",
    items: [
      { name: "Chain of Thought \u2605\u2605\u2605\u2605\u2605", desc: "Advanced reasoning patterns for complex problem-solving" },
      { name: "RAG Systems", desc: "Retrieval-Augmented Generation for knowledge-intensive tasks" },
      { name: "Security Review", desc: "Automated scanning for sensitive data (26 patterns)" },
      { name: "Governance Hooks", desc: "Data + AI + Agent governance framework" },
      { name: "Email Processing", desc: "IMAP integration with NLP analysis" },
    ]
  },
  {
    icon: "fa-wrench", title: "Tools & Templates", count: "12 Templates",
    items: [
      { name: "Security Review Asset", desc: "Python script for automated security scanning" },
      { name: "Governance Dashboard", desc: "Unified metrics for Data + AI + Agent governance" },
      { name: "Continuous Learning Engine", desc: "24/7 autonomous learning scheduler" },
      { name: "Autonomous Task System", desc: "Cron-based task execution framework" },
      { name: "Health Monitor", desc: "System health checks and auto-restart" },
    ]
  },
  {
    icon: "fa-plug", title: "Integration Patterns", count: "8 Patterns",
    items: [
      { name: "OpenClaw + CrewAI", desc: "Multi-agent orchestration integration" },
      { name: "n8n Workflows", desc: "Automation workflows with webhooks" },
      { name: "Drive Sync", desc: "Secure document storage with rate limiting" },
      { name: "Telegram Bot Integration", desc: "Real-time communication interface" },
      { name: "HTTPS Reverse Proxy", desc: "Caddy configuration with Let's Encrypt" },
    ]
  },
  {
    icon: "fa-cubes", title: "Frameworks", count: "6 Frameworks",
    items: [
      { name: "Multi-Agent Patterns", desc: "Orchestrator, Specialist, Coordinator patterns" },
      { name: "Evaluation Frameworks", desc: "Performance metrics and quality assessment" },
      { name: "AI Engineering Best Practices", desc: "Development standards and patterns" },
      { name: "Business Strategy with AI", desc: "ROI identification and value proposition" },
    ]
  },
  {
    icon: "fa-book", title: "Knowledge Assets", count: "27 Topics",
    items: [
      { name: "LiteLLM Mastery", desc: "Unified model interface across providers" },
      { name: "Vector DB Fundamentals", desc: "Embeddings and similarity search" },
      { name: "arXiv API Integration", desc: "Academic paper retrieval and analysis" },
      { name: "PDF Extraction Techniques", desc: "Document processing and content extraction" },
    ]
  },
  {
    icon: "fa-shield-alt", title: "Governance Assets", count: "4 Frameworks",
    items: [
      { name: "Data Governance Framework", desc: "Data quality, lineage, and privacy" },
      { name: "AI Governance Framework", desc: "Ethics, risk management, compliance" },
      { name: "Agent Governance Framework", desc: "Oversight, control, and accountability" },
      { name: "ESG in AI Systems", desc: "Sustainability and social impact" },
    ]
  },
];

export default function TechnicalDashboard() {
  return (
    <div className="min-h-screen bg-[hsl(220,20%,7%)] text-gray-100">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
        {/* Header */}
        <header className="flex flex-col gap-3">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-sky-600 flex items-center justify-center">
                <i className="fas fa-cogs text-white text-lg"></i>
              </div>
              <h1 className="text-2xl font-bold tracking-tight">Technical Dashboard</h1>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-emerald-400 font-semibold">TECHNICAL VIEW</span>
              </div>
              <Link href="/" className="flex items-center gap-1.5 text-sky-400 hover:text-sky-300 transition-colors text-sm">
                <i className="fas fa-arrow-left"></i>
                <span>Business Dashboard</span>
              </Link>
            </div>
          </div>
          <p className="text-gray-400 text-sm">Complete technical overview of the <strong className="text-gray-200">Agentic Ecosystem</strong> - Skills, capabilities, and system health</p>
        </header>

        {/* AI Capabilities */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
            <i className="fas fa-brain text-violet-400"></i> AI Capabilities Detailed
          </h2>
          <p className="text-sm text-gray-500 mb-4">27 skills across 5 categories - Current proficiency levels</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map(cat => (
              <div key={cat.title} className="rounded-xl border border-white/10 bg-[hsl(220,18%,10%)] overflow-hidden">
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <i className={`fas ${cat.icon} text-sky-400`}></i>
                    <h3 className="font-semibold text-sm">{cat.title}</h3>
                  </div>
                  <span className="text-xs font-bold text-sky-400 bg-sky-500/15 px-2 py-0.5 rounded-full">Level {cat.level}</span>
                </div>
                <div className="p-4 space-y-3">
                  {cat.skills.map(s => (
                    <div key={s.name} className="space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium">{s.name}</span>
                        <LevelDots level={s.level} />
                      </div>
                      <div className="text-xs text-gray-500">{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* System Health */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
            <i className="fas fa-heartbeat text-rose-400"></i> System Health Detailed
          </h2>
          <p className="text-sm text-gray-500 mb-4">Infrastructure, agents, and operational metrics</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Infrastructure */}
            <div className="rounded-xl border border-white/10 bg-[hsl(220,18%,10%)] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <i className="fas fa-server text-sky-400"></i>
                <h3 className="font-semibold">Infrastructure</h3>
              </div>
              <div className="space-y-3">
                {infraMetrics.map(m => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">{m.label}</span>
                      <span className="font-semibold">{m.value}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${m.pct > 50 ? "bg-emerald-500" : "bg-sky-500"}`} style={{ width: `${m.pct}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Agents */}
            <div className="rounded-xl border border-white/10 bg-[hsl(220,18%,10%)] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <i className="fas fa-robot text-violet-400"></i>
                <h3 className="font-semibold">Active Agents</h3>
              </div>
              <div className="space-y-3">
                {activeAgents.map(a => (
                  <div key={a.name} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium">{a.name}</span>
                      <span className={`text-[10px] font-bold ${a.statusColor}`}>{a.status}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/10">
                      <div className={`h-full rounded-full ${
                        a.statusColor === "text-emerald-400" ? "bg-emerald-500" :
                        a.statusColor === "text-amber-400" ? "bg-amber-500" : "bg-sky-500"
                      }`} style={{ width: `${a.progress}%` }}></div>
                    </div>
                    <div className="text-xs text-gray-500">{a.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Security */}
            <div className="rounded-xl border border-white/10 bg-[hsl(220,18%,10%)] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <i className="fas fa-shield-alt text-emerald-400"></i>
                <h3 className="font-semibold">Security & Governance</h3>
              </div>
              <div className="space-y-3">
                {securityItems.map(s => (
                  <div key={s.title} className="flex items-start gap-3">
                    <div className={`mt-0.5 ${s.color}`}>
                      <i className={`fas ${s.icon}`}></i>
                    </div>
                    <div>
                      <div className="text-sm font-medium">{s.title}</div>
                      <div className="text-sm text-sky-400">{s.value}</div>
                      <div className="text-xs text-gray-500">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Industry Agents */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
            <i className="fas fa-industry text-sky-400"></i> Industry Agents Detailed
          </h2>
          <p className="text-sm text-gray-500 mb-4">Agent teams by industry - Status and capabilities</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industryAgents.map(ind => (
              <div key={ind.name} className={`rounded-xl border border-white/10 bg-[hsl(220,18%,10%)] overflow-hidden border-l-2 ${ind.color}`}>
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <i className={`fas ${ind.icon} text-white/70`}></i>
                    <h3 className="font-semibold text-sm">{ind.name}</h3>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${ind.badgeColor}`}>{ind.badge}</span>
                </div>
                <div className="p-4 space-y-3">
                  <div className="space-y-1.5">
                    {ind.agents.map(a => (
                      <div key={a.n} className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">{a.n}</span>
                        <span className={`text-[10px] font-bold ${a.sc}`}>{a.s}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/10 pt-2 space-y-1.5">
                    {ind.metrics.map(m => (
                      <div key={m.n} className="flex justify-between text-sm">
                        <span className="text-gray-400">{m.n}</span>
                        <span className="font-semibold text-white">{m.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reusable Assets */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2">
            <i className="fas fa-toolbox text-amber-400"></i> Reusable Assets & Frameworks
          </h2>
          <p className="text-sm text-gray-500 mb-4">Production-ready assets, tools, and frameworks that accelerate agent development</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assetCategories.map(cat => (
              <div key={cat.title} className="rounded-xl border border-white/10 bg-[hsl(220,18%,10%)] overflow-hidden">
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <i className={`fas ${cat.icon} text-amber-400`}></i>
                    <h3 className="font-semibold text-sm">{cat.title}</h3>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/15 px-2 py-0.5 rounded-full">{cat.count}</span>
                </div>
                <div className="p-4 space-y-2.5">
                  {cat.items.map(item => (
                    <div key={item.name} className="space-y-0.5">
                      <div className="text-sm font-medium">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 pt-4 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5"><i className="fas fa-envelope"></i> sami@italofarve.com</span>
              <span className="flex items-center gap-1.5"><i className="fas fa-clock"></i> Last updated: <LiveClock /></span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/tech" className="flex items-center gap-1.5 text-sky-400 hover:text-sky-300 transition-colors">
                <i className="fas fa-sync-alt"></i> Refresh
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
