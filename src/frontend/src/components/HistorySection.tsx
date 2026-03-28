import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Loader2,
  RefreshCw,
  Trash2,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

interface HistoryEntry {
  input: string;
  result: {
    verdict: string;
    confidenceScore: bigint;
    credibilityScore: bigint;
    explanation: string;
    timestamp: bigint;
    keyIndicators: string[];
    factSources: string[];
  };
}

function VerdictIcon({ verdict }: { verdict: string }) {
  const v = verdict.toUpperCase();
  if (v === "REAL") return <CheckCircle className="w-4 h-4 text-green-400" />;
  if (v === "FAKE") return <XCircle className="w-4 h-4 text-red-400" />;
  return <AlertTriangle className="w-4 h-4 text-amber-400" />;
}

function verdictClass(v: string) {
  const u = v.toUpperCase();
  if (u === "REAL") return "text-green-400 bg-green-500/10 border-green-500/30";
  if (u === "FAKE") return "text-red-400 bg-red-500/10 border-red-500/30";
  return "text-amber-400 bg-amber-500/10 border-amber-500/30";
}

export function HistorySection() {
  const { actor } = useActor();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const loadHistory = async () => {
    if (!actor) {
      toast.error("Backend not ready");
      return;
    }
    setLoading(true);
    try {
      const data = await actor.getHistory();
      setHistory(data as HistoryEntry[]);
      setLoaded(true);
    } catch (err) {
      toast.error(
        `Failed to load history: ${err instanceof Error ? err.message : String(err)}`,
      );
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    if (!actor) return;
    setClearing(true);
    try {
      await actor.clearHistory();
      setHistory([]);
      toast.success("History cleared successfully");
    } catch (err) {
      toast.error(
        `Failed to clear history: ${err instanceof Error ? err.message : String(err)}`,
      );
    } finally {
      setClearing(false);
    }
  };

  const formatTime = (ts: bigint) => {
    try {
      return new Date(Number(ts) / 1_000_000).toLocaleString();
    } catch {
      return "—";
    }
  };

  return (
    <section
      id="history"
      className="relative py-24 px-4 sm:px-6"
      data-ocid="history.section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 badge-accent">Session History</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-black mb-4">
            Analysis <span className="gradient-text">History</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Browse all past analyses from this session. Click Load History to
            fetch from the backend.
          </p>
        </div>

        <div className="glass-card rounded-2xl border border-border overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <span className="text-sm font-semibold text-foreground">
              {loaded ? `${history.length} analyses` : "Not loaded yet"}
            </span>
            <div className="flex gap-2">
              <Button
                data-ocid="history.load.button"
                size="sm"
                variant="outline"
                onClick={loadHistory}
                disabled={loading}
                className="gap-1.5 text-xs border-border text-muted-foreground hover:text-foreground"
              >
                {loading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="w-3.5 h-3.5" />
                )}
                {loading ? "Loading..." : "Load History"}
              </Button>
              {history.length > 0 && (
                <Button
                  data-ocid="history.clear.button"
                  size="sm"
                  variant="outline"
                  onClick={clearHistory}
                  disabled={clearing}
                  className="gap-1.5 text-xs border-destructive/40 text-destructive hover:bg-destructive/10"
                >
                  {clearing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="w-3.5 h-3.5" />
                  )}
                  Clear All
                </Button>
              )}
            </div>
          </div>

          {/* Empty — not loaded */}
          {!loaded && (
            <div
              data-ocid="history.empty_state"
              className="flex flex-col items-center justify-center gap-3 py-16 text-center"
            >
              <Clock className="w-10 h-10 text-muted-foreground/30" />
              <p className="text-muted-foreground text-sm">
                Click &quot;Load History&quot; to view past analyses
              </p>
            </div>
          )}

          {/* Empty — loaded but none */}
          {loaded && history.length === 0 && (
            <div
              data-ocid="history.empty_state"
              className="flex flex-col items-center justify-center gap-3 py-16 text-center"
            >
              <Clock className="w-10 h-10 text-muted-foreground/30" />
              <p className="text-muted-foreground text-sm">
                No analyses yet. Run some analyses in the Demo section!
              </p>
            </div>
          )}

          {/* Table */}
          {loaded && history.length > 0 && (
            <ScrollArea className="max-h-[500px]">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground text-xs">
                      #
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Input
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Verdict
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Confidence
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Credibility
                    </TableHead>
                    <TableHead className="text-muted-foreground text-xs">
                      Analyzed At
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((entry, i) => (
                    <motion.tr
                      key={`${entry.result.timestamp.toString()}-${i}`}
                      data-ocid={`history.item.${i + 1}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-border hover:bg-muted/30 transition-colors"
                    >
                      <TableCell className="text-muted-foreground text-xs font-mono">
                        {i + 1}
                      </TableCell>
                      <TableCell className="max-w-[200px]">
                        <p
                          className="text-sm text-foreground truncate"
                          title={entry.input}
                        >
                          {entry.input.slice(0, 80)}
                          {entry.input.length > 80 ? "..." : ""}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-bold ${verdictClass(entry.result.verdict)}`}
                        >
                          <VerdictIcon verdict={entry.result.verdict} />
                          {entry.result.verdict.toUpperCase()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-semibold text-foreground">
                          {Number(entry.result.confidenceScore)}%
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-semibold text-foreground">
                          {Number(entry.result.credibilityScore)}/100
                        </span>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        {formatTime(entry.result.timestamp)}
                      </TableCell>
                    </motion.tr>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          )}
        </div>
      </div>
    </section>
  );
}
