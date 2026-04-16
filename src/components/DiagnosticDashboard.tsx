import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Zap, Leaf, Gauge, DollarSign, Wrench, AlertTriangle,
  Activity, TrendingDown, ArrowLeft, BarChart3, Bell, Shield, Cpu
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line
} from "recharts";
import type { MachineData, DiagnosticResult, RetrofitSuggestion, MonitoringAlert } from "@/lib/diagnosticEngine";
import {
  calculateDiagnostic, generateRetrofitSuggestions, generateMonitoringAlerts, generateConsumptionHistory
} from "@/lib/diagnosticEngine";

interface Props {
  data: MachineData;
  onReset: () => void;
}

type Tab = "diagnostic" | "retrofit" | "monitoring";

export default function DiagnosticDashboard({ data, onReset }: Props) {
  const [tab, setTab] = useState<Tab>("diagnostic");
  const [diagnostic, setDiagnostic] = useState<DiagnosticResult | null>(null);
  const [retrofits, setRetrofits] = useState<RetrofitSuggestion[]>([]);
  const [alerts, setAlerts] = useState<MonitoringAlert[]>([]);
  const [chartData, setChartData] = useState<{ month: string; consumo: number; meta: number }[]>([]);

  useEffect(() => {
    const diag = calculateDiagnostic(data);
    setDiagnostic(diag);
    setRetrofits(generateRetrofitSuggestions(data, diag));
    setAlerts(generateMonitoringAlerts());
    setChartData(generateConsumptionHistory());
  }, [data]);

  if (!diagnostic) return null;

  const efficiencyColor =
    diagnostic.efficiency >= 85 ? "text-primary" :
    diagnostic.efficiency >= 70 ? "text-yellow-600" : "text-destructive";

  const stats = [
    { icon: Zap, label: "Consumo Anual", value: `${diagnostic.annualConsumption.toLocaleString("pt-BR")} kWh`, iconBg: "bg-primary/10", iconColor: "text-primary" },
    { icon: Leaf, label: "Emissão CO₂", value: `${diagnostic.co2Emission.toLocaleString("pt-BR")} ton`, iconBg: "bg-secondary/10", iconColor: "text-secondary" },
    { icon: Gauge, label: "Eficiência", value: `${diagnostic.efficiency}% — ${diagnostic.efficiencyLabel}`, iconBg: "bg-yellow-50", iconColor: efficiencyColor },
    { icon: DollarSign, label: "Custo Mensal Est.", value: `R$ ${diagnostic.monthlyCost.toLocaleString("pt-BR")}`, iconBg: "bg-muted", iconColor: "text-foreground" },
  ];

  const tabs: { id: Tab; label: string; icon: typeof Zap }[] = [
    { id: "diagnostic", label: "Diagnóstico", icon: BarChart3 },
    { id: "retrofit", label: "Retrofit", icon: Wrench },
    { id: "monitoring", label: "Monitoramento", icon: Activity },
  ];

  const priorityStyles = {
    alta: "bg-destructive/10 text-destructive border-destructive/20",
    média: "bg-yellow-50 text-yellow-700 border-yellow-200",
    baixa: "bg-primary/10 text-primary border-primary/20",
  };

  const alertIconColor = {
    critical: "text-destructive",
    warning: "text-yellow-600",
    info: "text-primary",
  };

  const alertBg = {
    critical: "border-l-destructive bg-destructive/5",
    warning: "border-l-yellow-500 bg-yellow-50/50",
    info: "border-l-primary bg-primary/5",
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border card-shadow">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Cpu className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold text-foreground text-sm">{data.type}</h1>
                <p className="text-xs text-muted-foreground">
                  {data.brand} • {data.year} • {data.power} kW • {data.hoursPerDay}h/dia
                </p>
              </div>
            </div>
            <button
              onClick={onReset}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Nova análise
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex gap-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  tab === t.id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8 w-full">
        {tab === "diagnostic" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-card rounded-xl border border-border p-5 card-shadow hover:card-shadow-md transition-shadow"
                >
                  <div className={`w-10 h-10 rounded-lg ${s.iconBg} flex items-center justify-center mb-3`}>
                    <s.icon className={`w-5 h-5 ${s.iconColor}`} />
                  </div>
                  <p className="text-xs text-muted-foreground mb-0.5">{s.label}</p>
                  <p className="text-lg font-bold text-foreground">{s.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Chart */}
            <div className="bg-card rounded-xl border border-border p-6 card-shadow">
              <h3 className="text-base font-semibold text-foreground mb-4">Consumo Mensal Estimado (kWh)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                  <XAxis dataKey="month" stroke="hsl(0 0% 55%)" fontSize={12} />
                  <YAxis stroke="hsl(0 0% 55%)" fontSize={12} />
                  <Tooltip
                    contentStyle={{ borderRadius: "8px", border: "1px solid hsl(0 0% 88%)", background: "#fff", fontSize: "13px" }}
                  />
                  <Legend />
                  <Bar dataKey="consumo" fill="hsl(138, 58%, 52%)" radius={[4, 4, 0, 0]} name="Consumo Real" />
                  <Bar dataKey="meta" fill="hsl(145, 100%, 29%)" radius={[4, 4, 0, 0]} name="Meta Otimizada" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}

        {tab === "retrofit" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold text-foreground">Recomendações de Retrofit</h3>
            </div>
            {retrofits.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-xl border border-border p-6 card-shadow hover:card-shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground">{r.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{r.description}</p>
                  </div>
                  <span className={`shrink-0 text-xs font-medium px-3 py-1 rounded-full border ${priorityStyles[r.priority]}`}>
                    {r.priority.charAt(0).toUpperCase() + r.priority.slice(1)}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground">Economia</p>
                    <p className="text-xl font-bold text-primary">{r.savingsPercent}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Redução CO₂</p>
                    <p className="text-xl font-bold text-secondary">{r.co2Reduction} ton</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">ROI</p>
                    <p className="text-xl font-bold text-foreground">{r.roiMonths} meses</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {tab === "monitoring" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5 text-primary" />
              <h3 className="text-base font-semibold text-foreground">Alertas em Tempo Real</h3>
              <span className="text-xs bg-destructive/10 text-destructive px-2.5 py-0.5 rounded-full font-medium ml-2">
                {alerts.filter(a => a.type === "critical").length} crítico(s)
              </span>
            </div>
            <div className="space-y-3 mb-8">
              {alerts.map((a, i) => (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className={`bg-card rounded-xl border border-border border-l-4 p-4 card-shadow ${alertBg[a.type]}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`w-4 h-4 ${alertIconColor[a.type]}`} />
                      <p className="text-sm font-medium text-foreground">{a.message}</p>
                    </div>
                    <div className="text-right shrink-0 ml-4">
                      {a.value && <p className="text-sm font-bold text-foreground">{a.value}</p>}
                      <p className="text-xs text-muted-foreground">{a.timestamp}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-card rounded-xl border border-border p-6 card-shadow">
              <h3 className="text-base font-semibold text-foreground mb-4">Tendência de Consumo</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 90%)" />
                  <XAxis dataKey="month" stroke="hsl(0 0% 55%)" fontSize={12} />
                  <YAxis stroke="hsl(0 0% 55%)" fontSize={12} />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(0 0% 88%)", background: "#fff", fontSize: "13px" }} />
                  <Line type="monotone" dataKey="consumo" stroke="hsl(138, 58%, 52%)" strokeWidth={2} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="meta" stroke="hsl(145, 100%, 29%)" strokeWidth={2} strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
