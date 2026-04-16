import { useState, useCallback } from "react";
import UploadScreen from "@/components/UploadScreen";
import AnalysisAnimation from "@/components/AnalysisAnimation";
import ValidationScreen from "@/components/ValidationScreen";
import DiagnosticDashboard from "@/components/DiagnosticDashboard";
import { generateMachineData } from "@/lib/diagnosticEngine";
import type { MachineData } from "@/lib/diagnosticEngine";

type Screen = "upload" | "analyzing" | "validation" | "dashboard";

export default function Index() {
  const [screen, setScreen] = useState<Screen>("upload");
  const [machineData, setMachineData] = useState<MachineData | null>(null);
  const [imageUrl, setImageUrl] = useState<string | undefined>();

  const handleUpload = useCallback((files: File[]) => {
    if (files[0]) {
      setImageUrl(URL.createObjectURL(files[0]));
    }
    setScreen("analyzing");
  }, []);

  const handleAnalysisComplete = useCallback(() => {
    setMachineData(generateMachineData());
    setScreen("validation");
  }, []);

  const handleConfirm = useCallback((data: MachineData) => {
    setMachineData(data);
    setScreen("dashboard");
  }, []);

  const handleReset = useCallback(() => {
    setScreen("upload");
    setMachineData(null);
    setImageUrl(undefined);
  }, []);

  switch (screen) {
    case "upload":
      return <UploadScreen onUpload={handleUpload} />;
    case "analyzing":
      return <AnalysisAnimation onComplete={handleAnalysisComplete} imageUrl={imageUrl} />;
    case "validation":
      return machineData ? <ValidationScreen data={machineData} onConfirm={handleConfirm} imageUrl={imageUrl} /> : null;
    case "dashboard":
      return machineData ? <DiagnosticDashboard data={machineData} onReset={handleReset} /> : null;
  }
}
