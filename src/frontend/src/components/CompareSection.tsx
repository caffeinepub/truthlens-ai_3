import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { GitCompare, Loader2, Trophy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import type { AnalysisResultData } from "./ResultCard";
import { ResultCard } from "./ResultCard";

const SAMPLE_A =
  "Scientists at MIT have discovered a new battery technology that could store solar energy for months rather than hours. The breakthrough, published in Nature Energy, uses a molecular solar thermal energy storage system. Independent researchers have verified the results in controlled laboratory conditions.";

const SAMPLE_B =
  "SHOCKING: MIT scientists HIDE breakthrough that could END fossil fuels forever! The energy companies don't want you to know about this SECRET battery discovered by rogue scientists. They've been suppressing this miracle technology for DECADES. Share this before Big Oil deletes it!";

export function CompareSection() {
  const { actor } = useActor();
  const [textA, setTextA] = useState(SAMPLE_A);
  const [textB, setTextB] = useState(SAMPLE_B);
  const [resultA, setResultA] = useState<AnalysisResultData | null>(null);
  const [resultB, setResultB] = useState<AnalysisResultData | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    if (!textA.trim() || !textB.trim()) {
      toast.error("Please enter text in both fields");
      return;
    }
    const key = localStorage.getItem("tl-gemini-key");
    if (!key) {
      toast.error("Please set your Gemini API key first");
      return;
    }
    if (!actor) {
      toast.error("Backend not ready");
      return;
    }
    setLoading(true);
    setResultA(null);
    setResultB(null);
    try {
      const res = await actor.compareTexts(textA.trim(), textB.trim());
      setResultA(res.first);
      setResultB(res.second);
    } catch (err) {
      toast.error(
        `Comparison failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    } finally {
      setLoading(false);
    }
  };

  const winnerLabel = (() => {
    if (!resultA || !resultB) return null;
    const scoreA = Number(resultA.credibilityScore);
    const scoreB = Number(resultB.credibilityScore);
    if (scoreA > scoreB) return "Text A is more credible";
    if (scoreB > scoreA) return "Text B is more credible";
    return "Both texts are equally credible";
  })();

  return (
    <section
      id="compare"
      className="relative py-24 px-4 sm:px-6"
      data-ocid="compare.section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Badge className="mb-4 badge-accent">Side-by-Side</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-black mb-4">
            Compare <span className="gradient-text">Two Sources</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Enter two versions of a story or claim and see which one is more
            credible according to Gemini AI analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="glass-card rounded-2xl p-5 border border-border space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 text-xs font-bold">
                A
              </div>
              <span className="text-sm font-semibold text-foreground">
                Text A
              </span>
            </div>
            <Textarea
              data-ocid="compare.texta.textarea"
              value={textA}
              onChange={(e) => {
                setTextA(e.target.value);
                setResultA(null);
                setResultB(null);
              }}
              placeholder="Paste first version here..."
              className="min-h-[160px] bg-background/50 border-border text-foreground text-sm resize-none"
            />
          </div>
          <div className="glass-card rounded-2xl p-5 border border-border space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 text-xs font-bold">
                B
              </div>
              <span className="text-sm font-semibold text-foreground">
                Text B
              </span>
            </div>
            <Textarea
              data-ocid="compare.textb.textarea"
              value={textB}
              onChange={(e) => {
                setTextB(e.target.value);
                setResultA(null);
                setResultB(null);
              }}
              placeholder="Paste second version here..."
              className="min-h-[160px] bg-background/50 border-border text-foreground text-sm resize-none"
            />
          </div>
        </div>

        <div className="flex justify-center mb-8">
          <Button
            data-ocid="compare.compare.button"
            onClick={handleCompare}
            disabled={loading || !textA.trim() || !textB.trim()}
            className="btn-primary gap-2 px-8 py-3 h-auto text-base"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Comparing with
                Gemini...
              </>
            ) : (
              <>
                <GitCompare className="w-4 h-4" /> Compare Both Texts
              </>
            )}
          </Button>
        </div>

        <AnimatePresence>
          {winnerLabel && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              data-ocid="compare.winner.panel"
              className="mb-6 glass-card rounded-2xl p-4 border border-primary/30 bg-primary/5 flex items-center justify-center gap-3"
            >
              <Trophy className="w-5 h-5 text-yellow-400" />
              <span className="font-bold text-foreground">{winnerLabel}</span>
              <Trophy className="w-5 h-5 text-yellow-400" />
            </motion.div>
          )}
        </AnimatePresence>

        {(resultA || resultB) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resultA && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 text-xs font-bold">
                    A
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    Text A Result
                  </span>
                </div>
                <ResultCard result={resultA} input={textA} compact />
              </div>
            )}
            {resultB && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 text-xs font-bold">
                    B
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    Text B Result
                  </span>
                </div>
                <ResultCard result={resultB} input={textB} compact />
              </div>
            )}
          </div>
        )}

        {loading && (
          <div
            data-ocid="compare.loading_state"
            className="flex flex-col items-center justify-center gap-4 py-16"
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-full border-2 border-primary/20 animate-spin-slow" />
              <div
                className="absolute inset-2 rounded-full border-2 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
                style={{ animation: "spin 0.8s linear infinite" }}
              />
              <GitCompare className="absolute inset-0 m-auto w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground animate-pulse">
              Gemini is analyzing both texts...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
