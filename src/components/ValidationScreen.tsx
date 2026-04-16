import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Edit3, ChevronRight, Cpu } from "lucide-react";
import type { MachineData } from "@/lib/diagnosticEngine";

interface Props {
  data: MachineData;
  onConfirm: (data: MachineData) => void;
  imageUrl?: string;
}

export default function ValidationScreen({ data, onConfirm, imageUrl }: Props) {
  const [formData, setFormData] = useState<MachineData>({ ...data });

  const update = (key: keyof MachineData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const fields: { key: keyof MachineData; label: string; type: string }[] = [
    { key: "type", label: "Tipo da Máquina", type: "text" },
    { key: "brand", label: "Fabricante", type: "text" },
    { key: "year", label: "Ano Estimado", type: "number" },
    { key: "power", label: "Potência (kW)", type: "number" },
    { key: "hoursPerDay", label: "Horas de Operação/Dia", type: "number" },
    { key: "condition", label: "Condição", type: "text" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border px-6 py-4 card-shadow">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Cpu className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-foreground text-sm">Sistema Inteligente de Diagnóstico</span>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl"
        >
          {/* Header badge */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 mb-3">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Análise concluída</span>
            </div>
            <h2 className="text-xl font-bold text-foreground mb-1">Dados Identificados pela IA</h2>
            <p className="text-muted-foreground text-sm">
              Revise os dados identificados e ajuste se necessário
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Image side */}
            {imageUrl && (
              <div className="lg:col-span-2">
                <div className="bg-card rounded-xl border border-border overflow-hidden card-shadow-md">
                  <img src={imageUrl} alt="Máquina" className="w-full aspect-[4/3] object-cover" />
                  <div className="p-4 border-t border-border">
                    <p className="text-xs text-muted-foreground">Imagem enviada para análise</p>
                  </div>
                </div>
              </div>
            )}

            {/* Form side */}
            <div className={imageUrl ? "lg:col-span-3" : "lg:col-span-5"}>
              <div className="bg-card rounded-xl border border-border p-6 card-shadow-md">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {fields.map((f, i) => (
                    <motion.div
                      key={f.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <label className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1 font-medium">
                        <Edit3 className="w-3 h-3" />
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        value={formData[f.key]}
                        onChange={(e) =>
                          update(f.key, f.type === "number" ? Number(e.target.value) : e.target.value)
                        }
                        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onConfirm(formData)}
                className="w-full mt-4 bg-primary hover:bg-secondary text-primary-foreground font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors card-shadow-md"
              >
                Gerar Diagnóstico Completo
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
