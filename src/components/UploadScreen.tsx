import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Upload, Camera, Cpu, ImageIcon, Clock } from "lucide-react";

interface UploadScreenProps {
  onUpload: (files: File[]) => void;
}

export default function UploadScreen({ onUpload }: UploadScreenProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length) onUpload(dropped);
  }, [onUpload]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length) onUpload(selected);
  };

  const tips = [
    { icon: Camera, label: "Visão geral da máquina" },
    { icon: ImageIcon, label: "Placa de identificação" },
    { icon: Cpu, label: "Componentes internos" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top bar */}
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
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl"
        >
          {/* Main upload card */}
          <div className="bg-card rounded-2xl border border-border p-8 md:p-12 card-shadow-lg">
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                Diagnóstico de Máquinas Industriais
              </h1>
              <p className="text-muted-foreground">
                Envie imagens da máquina para análise automática com IA
              </p>
            </div>

            {/* Drop zone */}
            <motion.div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              whileHover={{ scale: 1.005 }}
              className={`
                relative rounded-xl border-2 border-dashed p-10 text-center cursor-pointer
                transition-all duration-200
                ${isDragging
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/40 hover:bg-muted/50"
                }
              `}
              onClick={() => document.getElementById("file-input")?.click()}
            >
              <input
                id="file-input"
                type="file"
                accept="image/*,video/*"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />
              <div className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-medium text-base">
                    Arraste imagens ou clique para selecionar
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    JPG, PNG ou MP4 • Múltiplos arquivos aceitos
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Tips row */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {tips.map((tip, i) => (
                <motion.div
                  key={tip.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-center gap-2.5 rounded-lg bg-muted/60 px-3.5 py-2.5"
                >
                  <tip.icon className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-xs text-foreground font-medium">{tip.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Optional fields below card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 bg-card rounded-xl border border-border p-5 card-shadow"
          >
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-medium">Informações opcionais</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Horas de operação/dia</label>
                <input
                  type="number"
                  placeholder="Ex: 8"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
                />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Ano estimado</label>
                <input
                  type="number"
                  placeholder="Ex: 2005"
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
