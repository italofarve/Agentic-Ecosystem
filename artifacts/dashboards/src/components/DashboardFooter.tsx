import { useEffect, useState } from "react";

function CurrentDate() {
  const [date, setDate] = useState("");
  useEffect(() => {
    const now = new Date();
    setDate(now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
  }, []);
  return <span>{date}</span>;
}

export default function DashboardFooter() {
  return (
    <footer className="border-t border-slate-200 pt-6 pb-8 mt-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-500 mb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <i className="fas fa-envelope text-slate-400"></i>
            <span>sami@italofarve.com</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-shield-alt text-slate-400"></i>
            <span>Enterprise-grade Security</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <i className="fas fa-sync-alt text-slate-400"></i>
            <span>Auto-refresh: Enabled</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-calendar text-slate-400"></i>
            <CurrentDate />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <i className="fab fa-linkedin text-slate-400"></i>
            <a href="https://www.linkedin.com/in/italofarve/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 transition-colors">Italo FarVe -  LinkedIn</a>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-code text-slate-400"></i>
            <span>Dashboard v1.1</span>
          </div>
        </div>
      </div>
      <div className="text-center space-y-1 text-xs text-slate-400 border-t border-slate-100 pt-4">
        <p>Sami, Agentic Ecosystem | Inspired by MIT &times; Harvard &times; IE innovation frameworks</p>
        <p>&copy; 2026 Italo FarVe | All systems operational</p>
      </div>
    </footer>
  );
}
