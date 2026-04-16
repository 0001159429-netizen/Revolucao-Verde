export interface MachineData {
  type: string;
  year: number;
  power: number;
  hoursPerDay: number;
  brand: string;
  condition: string;
}

export interface DiagnosticResult {
  annualConsumption: number;
  co2Emission: number;
  efficiency: number;
  efficiencyLabel: string;
  monthlyCost: number;
}

export interface RetrofitSuggestion {
  title: string;
  description: string;
  savingsPercent: number;
  co2Reduction: number;
  roiMonths: number;
  priority: "alta" | "média" | "baixa";
}

export interface MonitoringAlert {
  id: string;
  type: "warning" | "critical" | "info";
  message: string;
  timestamp: string;
  value?: string;
}

const MACHINE_TYPES = [
  "Motor Elétrico Industrial",
  "Compressor de Ar",
  "Bomba Centrífuga",
  "Ventilador Industrial",
  "Esteira Transportadora",
  "Torno Mecânico CNC",
];

const BRANDS = ["WEG", "Siemens", "ABB", "Schneider Electric", "Danfoss", "Bosch Rexroth"];

const CONDITIONS = ["Bom", "Regular", "Desgastado", "Crítico"];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMachineData(): MachineData {
  return {
    type: MACHINE_TYPES[rand(0, MACHINE_TYPES.length - 1)],
    year: rand(1992, 2015),
    power: rand(10, 75),
    hoursPerDay: rand(6, 16),
    brand: BRANDS[rand(0, BRANDS.length - 1)],
    condition: CONDITIONS[rand(0, CONDITIONS.length - 1)],
  };
}

export function calculateDiagnostic(data: MachineData): DiagnosticResult {
  const ageFactor = Math.max(0.5, 1 - (2026 - data.year) * 0.015);
  const annualConsumption = Math.round(data.power * data.hoursPerDay * 365 * (1 / ageFactor));
  const co2Emission = Math.round(annualConsumption * 0.092 * 10) / 10;
  const efficiency = Math.round(ageFactor * 100);
  const monthlyCost = Math.round((annualConsumption / 12) * 0.65);

  let efficiencyLabel = "Alta";
  if (efficiency < 60) efficiencyLabel = "Crítica";
  else if (efficiency < 75) efficiencyLabel = "Baixa";
  else if (efficiency < 85) efficiencyLabel = "Moderada";

  return { annualConsumption, co2Emission, efficiency, efficiencyLabel, monthlyCost };
}

export function generateRetrofitSuggestions(data: MachineData, diag: DiagnosticResult): RetrofitSuggestion[] {
  const suggestions: RetrofitSuggestion[] = [];

  if (data.year < 2005) {
    suggestions.push({
      title: "Instalação de VFD (Inversor de Frequência)",
      description: "Permite controle preciso de velocidade, reduzindo consumo em cargas parciais.",
      savingsPercent: rand(20, 35),
      co2Reduction: Math.round(diag.co2Emission * 0.25),
      roiMonths: rand(8, 18),
      priority: "alta",
    });
  }

  if (diag.efficiency < 80) {
    suggestions.push({
      title: "Substituição por Motor de Alta Eficiência (IE4)",
      description: "Motores IE4 oferecem perdas até 40% menores que motores convencionais.",
      savingsPercent: rand(15, 30),
      co2Reduction: Math.round(diag.co2Emission * 0.2),
      roiMonths: rand(12, 30),
      priority: "alta",
    });
  }

  if (data.hoursPerDay > 10) {
    suggestions.push({
      title: "Sistema de Monitoramento IoT",
      description: "Sensores inteligentes para detecção preditiva de falhas e otimização operacional.",
      savingsPercent: rand(8, 15),
      co2Reduction: Math.round(diag.co2Emission * 0.1),
      roiMonths: rand(6, 12),
      priority: "média",
    });
  }

  suggestions.push({
    title: "Manutenção Preditiva com Análise de Vibração",
    description: "Previne falhas catastróficas e mantém eficiência operacional máxima.",
    savingsPercent: rand(5, 12),
    co2Reduction: Math.round(diag.co2Emission * 0.08),
    roiMonths: rand(4, 10),
    priority: "média",
  });

  if (data.power > 30) {
    suggestions.push({
      title: "Otimização do Fator de Potência",
      description: "Instalação de banco de capacitores para correção do fator de potência.",
      savingsPercent: rand(3, 8),
      co2Reduction: Math.round(diag.co2Emission * 0.05),
      roiMonths: rand(3, 8),
      priority: "baixa",
    });
  }

  return suggestions;
}

export function generateMonitoringAlerts(): MonitoringAlert[] {
  const now = new Date();
  return [
    {
      id: "1",
      type: "critical",
      message: "Consumo 23% acima do esperado para o período",
      timestamp: new Date(now.getTime() - 300000).toLocaleTimeString("pt-BR"),
      value: "47.3 kW",
    },
    {
      id: "2",
      type: "warning",
      message: "Vibração anormal detectada no eixo principal",
      timestamp: new Date(now.getTime() - 900000).toLocaleTimeString("pt-BR"),
      value: "4.2 mm/s",
    },
    {
      id: "3",
      type: "warning",
      message: "Temperatura do rolamento acima do limiar",
      timestamp: new Date(now.getTime() - 1800000).toLocaleTimeString("pt-BR"),
      value: "78°C",
    },
    {
      id: "4",
      type: "info",
      message: "Máquina operando em carga parcial (32%)",
      timestamp: new Date(now.getTime() - 3600000).toLocaleTimeString("pt-BR"),
      value: "32%",
    },
    {
      id: "5",
      type: "info",
      message: "Ciclo de manutenção preventiva em 12 dias",
      timestamp: new Date(now.getTime() - 7200000).toLocaleTimeString("pt-BR"),
    },
  ];
}

export function generateConsumptionHistory(): { month: string; consumo: number; meta: number }[] {
  const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
  const base = rand(3000, 8000);
  return months.map((month) => ({
    month,
    consumo: base + rand(-800, 800),
    meta: base - rand(200, 600),
  }));
}
