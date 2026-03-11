import { useEffect, useState } from "react";
import { Link } from "wouter";
import DashboardFooter from "@/components/DashboardFooter";

function RefreshCounter() {
  const [count, setCount] = useState(60);
  useEffect(() => {
    const id = setInterval(() => setCount(c => (c <= 1 ? 60 : c - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{count}s</span>;
}

const glanceCards = [
  { icon: "fa-bolt", title: "Business Value", metric: "54M\u20AC", label: "Annual ROI Potential", desc: "Enterprise-scale impact across 8 industries", gradient: "from-amber-50 to-orange-50 border-amber-200", iconBg: "bg-amber-100 text-amber-600" },
  { icon: "fa-rocket", title: "Speed to Value", metric: "2-4 days", label: "From zero to operational", desc: "vs. 6-12 months traditional", gradient: "from-sky-50 to-blue-50 border-sky-200", iconBg: "bg-sky-100 text-sky-600" },
  { icon: "fa-shield-alt", title: "Risk Reduction", metric: "92%", label: "Compliance errors eliminated", desc: "Governance-first design", gradient: "from-emerald-50 to-green-50 border-emerald-200", iconBg: "bg-emerald-100 text-emerald-600" },
  { icon: "fa-cogs", title: "Business Agent Skills", metric: "27", label: "Systemic capabilities", desc: "People + Process + Technology integration", gradient: "from-violet-50 to-purple-50 border-violet-200", iconBg: "bg-violet-100 text-violet-600" },
];

const industries = [
  { icon: "fa-university", name: "Finance", badge: "READY", badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200", headerColor: "from-blue-500 to-blue-600", metrics: [{ n: "Compliance Automation", v: "100%" }, { n: "Fraud Detection", v: "99.9%" }, { n: "ROI Potential", v: "12M\u20AC" }] },
  { icon: "fa-code-branch", name: "Fintech", badge: "READY", badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200", headerColor: "from-cyan-500 to-cyan-600", metrics: [{ n: "Transaction Speed", v: "5x" }, { n: "Cost Reduction", v: "65%" }, { n: "ROI Potential", v: "5.5M\u20AC" }] },
  { icon: "fa-bolt", name: "Energy", badge: "READY", badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200", headerColor: "from-amber-500 to-amber-600", metrics: [{ n: "Grid Optimization", v: "45%" }, { n: "Cost Reduction", v: "35%" }, { n: "ROI Potential", v: "8.2M\u20AC" }] },
  { icon: "fa-heartbeat", name: "Healthcare", badge: "BUILDING", badgeColor: "bg-amber-100 text-amber-700 border-amber-200", headerColor: "from-rose-500 to-rose-600", metrics: [{ n: "Diagnosis Accuracy", v: "96%" }, { n: "Research Speed", v: "25x" }, { n: "ROI Potential", v: "4.8M\u20AC" }] },
  { icon: "fa-shipping-fast", name: "Supply Chain", badge: "BUILDING", badgeColor: "bg-amber-100 text-amber-700 border-amber-200", headerColor: "from-orange-500 to-orange-600", metrics: [{ n: "Delivery Accuracy", v: "99.5%" }, { n: "Inventory Cost", v: "\u221275%" }, { n: "ROI Potential", v: "9.3M\u20AC" }] },
  { icon: "fa-flask", name: "Product R&D", badge: "READY", badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200", headerColor: "from-purple-500 to-purple-600", metrics: [{ n: "R&D Cost Reduction", v: "70%" }, { n: "Prototyping Velocity", v: "12x" }, { n: "ROI Potential", v: "7.5M\u20AC" }] },
  { icon: "fa-users", name: "HR & Talent", badge: "BUILDING", badgeColor: "bg-amber-100 text-amber-700 border-amber-200", headerColor: "from-pink-500 to-pink-600", metrics: [{ n: "Recruitment Speed", v: "90%" }, { n: "Employee Capacity", v: "+40%" }, { n: "ROI Potential", v: "6.8M\u20AC" }] },
  { icon: "fa-atom", name: "Quantum", badge: "FUTURE", badgeColor: "bg-sky-100 text-sky-700 border-sky-200", headerColor: "from-indigo-500 to-indigo-600", metrics: [{ n: "Algorithm Speed", v: "1000x" }, { n: "Research Acceleration", v: "50x" }, { n: "Strategic Value", v: "Priceless" }] },
];

const focusItems = [
  { icon: "fa-search", name: "Research Expert Agent", progress: 45, time: "Today EOD", desc: "AI-powered analysis of academic papers using Chain of Thought reasoning to detect emerging trends that accelerate innovation." },
  { icon: "fa-newspaper", name: "Newsletter Automation", progress: 15, time: "2-3 days", desc: "End-to-end content curation and distribution system for detecting critical market updates and emerging trends." },
];

const advantages = [
  { icon: "fa-industry", title: "Industry-Ready Agent Teams", metrics: [{ n: "Industries Covered", v: "8" }, { n: "Readiness Status", v: "2 READY \u2022 4 BUILDING \u2022 2 FUTURE" }, { n: "Time-to-Deploy", v: "2-4 days" }], desc: "Pre-built agent teams for Finance, Fintech, Energy, Healthcare, Supply Chain, Product R&D, HR, and Quantum. Each team includes specialized agents with industry-specific knowledge." },
  { icon: "fa-toolbox", title: "Reusable Assets Library", metrics: [{ n: "Pre-built Skills", v: "19" }, { n: "Security & Governance", v: "Automated Frameworks" }, { n: "Integration Templates", v: "n8n \u2022 Drive \u2022 Google ADK \u2022 CrewAI" }], desc: "Production-ready assets including Chain of Thought \u2605\u2605\u2605\u2605\u2605, Security Review, Governance Hooks, and integration patterns. Accelerate development by 70%." },
  { icon: "fa-brain", title: "Auto-Learning Engine", metrics: [{ n: "Topics Mastered", v: "27" }, { n: "Learning Mode", v: "24/7 Autonomous" }, { n: "Knowledge Optimization", v: "RAG + CoT Integrated" }], desc: "Continuous, autonomous learning system that improves skills in real-time. Combines Retrieval-Augmented Generation with Chain of Thought reasoning." },
  { icon: "fa-project-diagram", title: "Multi-Agent Orchestration", metrics: [{ n: "Framework Integration", v: "Google ADK + CrewAI" }, { n: "Governance Model", v: "Human-in-the-Loop" }, { n: "Scalability", v: "1 \u2192 100+ Agents" }], desc: "Best-of-breed integration combining Google ADK's agent orchestration with CrewAI's multi-agent coordination. Built-in governance and oversight." },
];

const skillCategories = [
  { name: "Chain of Thought", level: 5, desc: "Advanced reasoning patterns" },
  { name: "Google ADK Framework", level: 4, desc: "Agent orchestration & skills" },
  { name: "AI Engineering", level: 4, desc: "RAG, Vector DBs, MLOps" },
  { name: "Governance", level: 3, desc: "Data + AI governance frameworks" },
];

const learningTopics = [
  { name: "Chain of Thought", status: "mastered" },
  { name: "RAG Systems", status: "mastered" },
  { name: "CrewAI", status: "mastered" },
  { name: "Multi-agent Patterns", status: "in-progress" },
  { name: "Agent Governance", status: "in-progress" },
  { name: "Advanced Orchestration", status: "planned" },
];

const agents = [
  { name: "Continuous Learning", status: "ACTIVE", color: "bg-emerald-100 text-emerald-700" },
  { name: "Autonomous Tasks", status: "ACTIVE", color: "bg-emerald-100 text-emerald-700" },
  { name: "Health Monitor", status: "ACTIVE", color: "bg-emerald-100 text-emerald-700" },
  { name: "Research Agent", status: "BUILDING", color: "bg-amber-100 text-amber-700" },
  { name: "Newsletter Agent", status: "PLANNED", color: "bg-sky-100 text-sky-700" },
];

function LevelBars({ level }: { level: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className={`w-5 h-1.5 rounded-full ${i <= level ? "bg-blue-500" : "bg-slate-200"}`} />
      ))}
    </div>
  );
}

export default function BusinessDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
        {/* Header */}
        <header className="flex flex-col gap-3">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-md">
                <i className="fas fa-robot text-white text-lg"></i>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Agentic Ecosystem</h1>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-emerald-600 font-semibold">BUSINESS VIEW</span>
              </div>
              <Link href="/tech" className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 transition-colors text-sm font-medium">
                <i className="fas fa-arrow-right"></i>
                <span>Technical Dashboard</span>
              </Link>
            </div>
          </div>
          <p className="text-slate-500 text-sm">Autonomous AI Agents that deliver <strong className="text-slate-800">measurable business impact</strong> in days, not months.</p>
        </header>

        {/* At a Glance */}
        <section>
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-800">
            <i className="fas fa-eye text-blue-600"></i> At a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {glanceCards.map(c => (
              <div key={c.title} className={`rounded-xl border bg-gradient-to-br ${c.gradient} p-5 space-y-2 shadow-sm`}>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg ${c.iconBg} flex items-center justify-center`}>
                    <i className={`fas ${c.icon}`}></i>
                  </div>
                  <h3 className="text-sm font-medium text-slate-600">{c.title}</h3>
                </div>
                <div className="text-3xl font-bold text-slate-900">{c.metric}</div>
                <div className="text-sm text-slate-600">{c.label}</div>
                <div className="text-xs text-slate-400">{c.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Industry Impact */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2 text-slate-800">
            <i className="fas fa-industry text-blue-600"></i> Industry Impact
          </h2>
          <p className="text-sm text-slate-500 mb-4">Where we deliver measurable results</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {industries.map(ind => (
              <div key={ind.name} className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                <div className={`bg-gradient-to-r ${ind.headerColor} px-4 py-3 flex items-center justify-between`}>
                  <div className="flex items-center gap-2">
                    <i className={`fas ${ind.icon} text-white/90`}></i>
                    <h3 className="font-semibold text-sm text-white">{ind.name}</h3>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${ind.badgeColor}`}>{ind.badge}</span>
                </div>
                <div className="p-4 space-y-2.5">
                  {ind.metrics.map(m => (
                    <div key={m.n} className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">{m.n}</span>
                      <span className="font-semibold text-slate-900">{m.v}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Current Focus */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2 text-slate-800">
            <i className="fas fa-bullseye text-blue-600"></i> Current Focus
          </h2>
          <p className="text-sm text-slate-500 mb-4">What we're building right now</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {focusItems.map(f => (
              <div key={f.name} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center">
                    <i className={`fas ${f.icon} text-blue-600`}></i>
                  </div>
                  <h3 className="font-semibold text-slate-800">{f.name}</h3>
                </div>
                <div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500" style={{ width: `${f.progress}%` }}></div>
                  </div>
                  <div className="flex justify-between mt-1.5 text-xs text-slate-400">
                    <span>{f.progress}% complete</span>
                    <span>{f.time}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Strategic Positioning */}
        <section className="rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-800">
                <i className="fas fa-chess-queen text-amber-500"></i> Strategic Leadership
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                <strong className="text-slate-800"><a href="https://www.linkedin.com/in/italofarve/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transition-colors">Italo FarVe</a></strong> combines AI expertise with business acumen to drive the design of systems that deliver real, measurable value. This ecosystem demonstrates how autonomous agents solve enterprise challenges with governance designed from the start.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: "fa-lightbulb", title: "Innovation", desc: "Practical AI applications" },
                  { icon: "fa-balance-scale", title: "Governance", desc: "Enterprise trust by design" },
                  { icon: "fa-chart-line", title: "ROI Focus", desc: "Measurable business impact" },
                ].map(p => (
                  <div key={p.title} className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-lg p-3">
                    <i className={`fas ${p.icon} text-amber-500`}></i>
                    <div>
                      <div className="text-sm font-semibold text-slate-700">{p.title}</div>
                      <div className="text-xs text-slate-400">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "5", label: "Industries" },
                { value: "19", label: "Reusable Components" },
                { value: "24/7", label: "Auto-Learning" },
                { value: "4/5", label: "Security Level" },
              ].map(s => (
                <div key={s.label} className="bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">{s.value}</div>
                  <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ecosystem Advantages */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2 text-slate-800">
            <i className="fas fa-chess-queen text-blue-600"></i> Ecosystem Advantages
          </h2>
          <p className="text-sm text-slate-500 mb-4">Structural competitive advantages that make this agentic ecosystem uniquely powerful</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {advantages.map(a => (
              <div key={a.title} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <i className={`fas ${a.icon} text-blue-600 text-lg`}></i>
                  </div>
                  <h3 className="font-semibold text-slate-800">{a.title}</h3>
                </div>
                <div className="space-y-2">
                  {a.metrics.map(m => (
                    <div key={m.n} className="flex justify-between items-start gap-2 text-sm">
                      <span className="text-slate-500 shrink-0">{m.n}</span>
                      <span className="font-medium text-slate-900 text-right">{m.v}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-400">{a.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Evolution */}
        <section>
          <h2 className="text-lg font-semibold mb-1 flex items-center gap-2 text-slate-800">
            <i className="fas fa-microchip text-blue-600"></i> Technical Evolution
          </h2>
          <p className="text-sm text-slate-500 mb-4">Under the hood: capabilities that power business results</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* AI Capabilities */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
              <div className="flex items-center gap-2">
                <i className="fas fa-brain text-violet-500"></i>
                <h3 className="font-semibold text-slate-800">AI & Business Skills Progress</h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[{ l: "Total Skills", v: "27" }, { l: "Average Level", v: "3.5/5" }, { l: "Mastered (L4-5)", v: "8" }].map(s => (
                  <div key={s.l} className="text-center bg-slate-50 border border-slate-100 rounded-lg p-2">
                    <div className="text-lg font-bold text-blue-600">{s.v}</div>
                    <div className="text-[10px] text-slate-500">{s.l}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-2.5">
                {skillCategories.map(sc => (
                  <div key={sc.name} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-700">{sc.name}</span>
                      <LevelBars level={sc.level} />
                    </div>
                    <div className="text-xs text-slate-400">{sc.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Engine */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
              <div className="flex items-center gap-2">
                <i className="fas fa-graduation-cap text-emerald-500"></i>
                <h3 className="font-semibold text-slate-800">Learning Engine</h3>
              </div>
              <div className="space-y-3">
                {[
                  { icon: "fa-book", value: "27", label: "Topics Mastered" },
                  { icon: "fa-sync-alt", value: "24/7", label: "Auto-Learning" },
                  { icon: "fa-chart-line", value: "+2.5", label: "Level Growth (2 weeks)" },
                ].map(s => (
                  <div key={s.label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                      <i className={`fas ${s.icon} text-emerald-600 text-sm`}></i>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-900">{s.value}</div>
                      <div className="text-xs text-slate-400">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {learningTopics.map(t => (
                  <span key={t.name} className={`text-[10px] px-2 py-1 rounded-full border ${
                    t.status === "mastered" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                    t.status === "in-progress" ? "bg-amber-50 text-amber-700 border-amber-200" :
                    "bg-sky-50 text-sky-700 border-sky-200"
                  }`}>{t.name}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 bg-amber-50 border border-amber-100 rounded-lg p-2.5">
                <i className="fas fa-lightbulb text-amber-500"></i>
                <span>Continuous autonomous learning accelerates capability development</span>
              </div>
            </div>

            {/* System Backbone */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
              <div className="flex items-center gap-2">
                <i className="fas fa-server text-blue-500"></i>
                <h3 className="font-semibold text-slate-800">System Backbone</h3>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Uptime", value: "99.9%", pct: 99.9 },
                  { label: "Active Agents", value: "4/5", pct: 80 },
                  { label: "Security Level", value: "4/5", pct: 80 },
                ].map(m => (
                  <div key={m.label} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">{m.label}</span>
                      <span className="font-semibold text-slate-900">{m.value}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${m.pct}%` }}></div>
                    </div>
                  </div>
                ))}
                <div className="flex justify-between text-sm items-center">
                  <span className="text-slate-500">Auto-Healing</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-slate-900">Enabled</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                </div>
              </div>
              <div className="border-t border-slate-100 pt-3 space-y-2">
                {agents.map(a => (
                  <div key={a.name} className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{a.name}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${a.color}`}>{a.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <Link href="/tech" className="mt-4 flex items-center justify-between bg-gradient-to-r from-blue-50 to-violet-50 border border-blue-200 rounded-xl p-4 group hover:from-blue-100 hover:to-violet-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <i className="fas fa-cogs text-blue-600"></i>
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-800">Explore the full Technical Dashboard</div>
                <div className="text-xs text-slate-500">Deep dive into 27 skills, system health, agent teams, and reusable frameworks</div>
              </div>
            </div>
            <i className="fas fa-arrow-right text-blue-500 group-hover:translate-x-1 transition-transform"></i>
          </Link>
        </section>

        <DashboardFooter />
      </div>
    </div>
  );
}
