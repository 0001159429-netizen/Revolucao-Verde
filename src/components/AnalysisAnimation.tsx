import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, ScanLine, Zap, BarChart3, Check } from "lucide-react";

const STEPS = [
  { icon: ScanLine, text: "Analisando imagens...", duration: 1500 },
  { icon: Cpu, text: "Identificando componentes...", duration: 1200 },
  { icon: Zap, text: "Estimando idade e eficiência...", duration: 1000 },
  { icon: BarChart3, text: "Calculando consumo e emissões...", duration: 1300 },
];

interface Props {
  onComplete: () => void;
  imageUrl?: string;
}

export default function AnalysisAnimation({ onComplete, imageUrl }: Props) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length) {
      setTimeout(onComplete, 500);
      return;
    }
    const duration = STEPS[step].duration;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setStep((s) => s + 1);
            setProgress(0);
          }, 300);
          return 100;
        }
        return p + 100 / (duration / 50);
      });
    }, 50);
    return () => clearInterval(interval);
  }, [step, onComplete]);

  const totalProgress = Math.min(((step + progress / 100) / STEPS.length) * 100, 100);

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

      <div className="flex-1 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-xl"
        >
          <div className="bg-card rounded-2xl border border-border p-8 card-shadow-lg">
            {/* Image preview */}
            {imageUrl && (
              <div className="relative rounded-xl overflow-hidden mb-6 aspect-video bg-muted">
                <img src={imageUrl} alt="Análise" className="w-full h-full object-cover" />
                <motion.div
                  className="absolute left-0 w-full h-0.5 bg-primary/80"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
              </div>
            )}

            <h2 className="text-lg font-semibold text-foreground mb-5">Processando análise...</h2>

            {/* Steps */}
            <div className="space-y-3 mb-6">
              {STEPS.map((s, i) => {
                const isActive = i === step;
                const isDone = i < step;
                return (
                  <motion.div
                    key={s.text}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive ? "bg-primary/5 border border-primary/20" : isDone ? "bg-muted/50" : "opacity-40"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      isDone ? "bg-primary" : isActive ? "bg-primary/15" : "bg-muted"
                    }`}>
                      {isDone ? (
                        <Check className="w-4 h-4 text-primary-foreground" />
                      ) : (
                        <s.icon className={`w-4 h-4 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium ${isActive ? "text-foreground" : isDone ? "text-muted-foreground" : "text-muted-foreground"}`}>
                        {s.text}
                      </p>
                      {isActive && (
                        <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
                          <motion.div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Overall progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-muted-foreground font-medium">Progresso total</p>
                <p className="text-xs text-foreground font-mono font-semibold">
                  {Math.round(totalProgress)}%
                </p>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${totalProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
