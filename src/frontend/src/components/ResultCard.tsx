import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  CheckCircle,
  Copy,
  Download,
  ExternalLink,
  RefreshCw,
  Shield,
  XCircle,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { toast } from "sonner";

export interface AnalysisResultData {
  verdict: string;
  confidenceScore: bigint;
  credibilityScore: bigint;
  explanation: string;
  keyIndicators: Array<string>;
  factSources: Array<string>;
  timestamp: bigint;
}

interface ResultCardProps {
  result: AnalysisResultData;
  input?: string;
  onReset?: () => void;
  compact?: boolean;
}

function normalizeVerdict(v: string): "REAL" | "FAKE" | "SUSPICIOUS" {
  const u = v.toUpperCase();
  if (u === "REAL") return "REAL";
  if (u === "FAKE") return "FAKE";
  return "SUSPICIOUS";
}

function CircularProgress({
  value,
  label,
  color,
}: { value: number; label: string; color: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <svg
          width="88"
          height="88"
          className="-rotate-90"
          role="img"
          aria-label={`${label}: ${value}`}
        >
          <circle
            cx="44"
            cy="44"
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="7"
          />
          <motion.circle
            cx="44"
            cy="44"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="text-lg font-black"
            style={{ color }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            {value}
          </motion.span>
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
        {label}
      </span>
    </div>
  );
}

export function ResultCard({
  result,
  input,
  onReset,
  compact = false,
}: ResultCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const verdict = normalizeVerdict(result.verdict);
  const confidence = Number(result.confidenceScore);
  const credibility = Number(result.credibilityScore);

  const verdictConfig = {
    REAL: {
      color: "#22c55e",
      textClass: "text-green-400",
      bgClass: "bg-green-500/10 border-green-500/30",
      dotClass: "bg-green-400",
      icon: CheckCircle,
      label: "REAL NEWS",
      glow: "shadow-[0_0_30px_rgba(34,197,94,0.2)]",
    },
    FAKE: {
      color: "#f87171",
      textClass: "text-red-400",
      bgClass: "bg-red-500/10 border-red-500/30",
      dotClass: "bg-red-400",
      icon: XCircle,
      label: "FAKE NEWS",
      glow: "shadow-[0_0_30px_rgba(248,113,113,0.2)]",
    },
    SUSPICIOUS: {
      color: "#f59e0b",
      textClass: "text-amber-400",
      bgClass: "bg-amber-500/10 border-amber-500/30",
      dotClass: "bg-amber-400",
      icon: AlertTriangle,
      label: "SUSPICIOUS",
      glow: "shadow-[0_0_30px_rgba(245,158,11,0.2)]",
    },
  };

  const cfg = verdictConfig[verdict];
  const VIcon = cfg.icon;

  const handleShare = async () => {
    const truncated = input
      ? `${input.slice(0, 120)}${input.length > 120 ? "..." : ""}`
      : "";
    const text = [
      "\uD83D\uDD0D TruthLens AI Analysis Result",
      "\u2501".repeat(20),
      `Verdict: ${cfg.label}`,
      `Confidence: ${confidence}%`,
      `Credibility Score: ${credibility}/100`,
      "",
      `Explanation: ${result.explanation}`,
      "",
      input ? `Analyzed text: "${truncated}"` : "",
      "",
      "Analyzed by TruthLens AI \u2014 truthlens.ai",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Result copied to clipboard!");
    } catch {
      toast.error("Failed to copy to clipboard");
    }
  };

  const handleExport = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 680;
    canvas.height = 420;
    const ctx = canvas.getContext("2d")!;

    const bg = ctx.createLinearGradient(0, 0, 680, 420);
    bg.addColorStop(0, "#0a0f1e");
    bg.addColorStop(1, "#0f0a1e");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 680, 420);

    ctx.strokeStyle = "rgba(99,102,241,0.4)";
    ctx.lineWidth = 1.5;
    if (ctx.roundRect) {
      ctx.roundRect(16, 16, 648, 388, 16);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.roundRect(16, 16, 648, 388, 16);
      ctx.fill();
    } else {
      ctx.strokeRect(16, 16, 648, 388);
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fillRect(16, 16, 648, 388);
    }

    ctx.fillStyle = "#60a5fa";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("\uD83D\uDD0D TruthLens AI", 40, 55);

    ctx.fillStyle = cfg.color;
    ctx.font = "bold 42px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(cfg.label, 340, 130);

    ctx.font = "16px sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.fillText(
      `Confidence: ${confidence}%   |   Credibility: ${credibility}/100`,
      340,
      175,
    );

    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 195);
    ctx.lineTo(640, 195);
    ctx.stroke();

    ctx.font = "14px sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.textAlign = "left";
    const words = result.explanation.split(" ");
    let line = "";
    let y = 225;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > 600) {
        ctx.fillText(line, 40, y);
        line = word;
        y += 22;
        if (y > 360) break;
      } else {
        line = test;
      }
    }
    if (line && y <= 360) ctx.fillText(line, 40, y);

    ctx.fillStyle = "rgba(255,255,255,0.3)";
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Powered by TruthLens AI \u00D7 Gemini", 340, 392);

    const link = document.createElement("a");
    link.download = `truthlens-${verdict.toLowerCase()}-result.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    toast.success("Result exported as image!");
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      data-ocid="result.card"
      className={`glass-card rounded-2xl p-6 space-y-5 ${cfg.glow} border border-border`}
    >
      {/* Header: verdict + badges */}
      <div className="flex flex-wrap items-center gap-4">
        <div
          className={`flex items-center gap-2.5 px-4 py-2 rounded-full border text-sm font-bold ${cfg.bgClass} ${cfg.textClass}`}
        >
          <div
            className={`w-2.5 h-2.5 rounded-full ${cfg.dotClass} animate-pulse`}
          />
          <VIcon className="w-4 h-4" />
          {cfg.label}
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
            <Shield className="w-3 h-3 mr-1" /> AI Verified
          </Badge>
          <Badge className="bg-accent/10 text-accent-foreground border-accent/20 text-xs">
            <Zap className="w-3 h-3 mr-1" /> Gemini
          </Badge>
        </div>
      </div>

      {/* Circular gauges */}
      <div className="flex gap-6 flex-wrap">
        <CircularProgress
          value={confidence}
          label="Confidence"
          color={cfg.color}
        />
        <CircularProgress
          value={credibility}
          label="Credibility"
          color="#60a5fa"
        />
      </div>

      {/* Explanation */}
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-2">
          AI Analysis
        </p>
        <p className="text-sm text-foreground/80 leading-relaxed">
          {result.explanation}
        </p>
      </div>

      {/* Key indicators */}
      {result.keyIndicators.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-2">
            Key Indicators
          </p>
          <ul className="space-y-1.5">
            {result.keyIndicators.map((indicator) => (
              <li
                key={indicator}
                className="flex items-start gap-2 text-sm text-foreground/70"
              >
                <span
                  className={`mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.dotClass}`}
                />
                {indicator}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Fact sources */}
      {!compact && result.factSources.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-2">
            Fact Sources Referenced
          </p>
          <div className="flex flex-wrap gap-2">
            {result.factSources.map((src) => (
              <span
                key={src}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-xs border border-border hover:border-primary/30 transition-colors"
              >
                <ExternalLink className="w-2.5 h-2.5" />
                {src}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      {!compact && (
        <div className="flex flex-wrap gap-2 pt-1 border-t border-border">
          <Button
            data-ocid="result.share_button"
            size="sm"
            variant="outline"
            onClick={handleShare}
            className="text-xs gap-1.5 border-border text-muted-foreground hover:text-foreground"
          >
            <Copy className="w-3.5 h-3.5" /> Share Result
          </Button>
          <Button
            data-ocid="result.export_button"
            size="sm"
            variant="outline"
            onClick={handleExport}
            className="text-xs gap-1.5 border-border text-muted-foreground hover:text-foreground"
          >
            <Download className="w-3.5 h-3.5" /> Export Image
          </Button>
          {onReset && (
            <Button
              data-ocid="result.reset_button"
              size="sm"
              variant="ghost"
              onClick={onReset}
              className="text-xs gap-1.5 text-muted-foreground hover:text-foreground ml-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Analyze Again
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
}
