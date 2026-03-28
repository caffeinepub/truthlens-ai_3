import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Globe, Loader2, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import type { AnalysisResultData } from "./ResultCard";
import { ResultCard } from "./ResultCard";

const SAMPLE_FAKE =
  "SHOCKING: Scientists EXPOSE the biggest hoax of the century! They don't want you to know this miracle cure that big pharma has been hiding. Breaking news: this secret conspiracy has been exposed — the fraud is now revealed! You won't believe what they've been lying about. Share before they delete this!";

const SAMPLE_REAL =
  "According to a new study published in the New England Journal of Medicine, researchers at Johns Hopkins University have found evidence that a modified mRNA vaccine demonstrates 94% efficacy against severe illness. The research, conducted over 18 months with data from 45,000 participants, was reviewed by independent scientists. The university published these findings following rigorous peer review and FDA oversight.";

const SAMPLE_URL = "https://www.bbc.com/news/science-environment";

export function DemoSection() {
  const { actor } = useActor();

  // Text tab
  const [textInput, setTextInput] = useState(SAMPLE_FAKE);
  const [textResult, setTextResult] = useState<AnalysisResultData | null>(null);
  const [textLoading, setTextLoading] = useState(false);

  // URL tab
  const [urlInput, setUrlInput] = useState(SAMPLE_URL);
  const [urlResult, setUrlResult] = useState<AnalysisResultData | null>(null);
  const [urlLoading, setUrlLoading] = useState(false);

  const checkApiKey = () => {
    const key = localStorage.getItem("tl-gemini-key");
    if (!key) {
      toast.error("Please set your Gemini API key first", {
        description: 'Click the "Set API Key" button in the navbar',
      });
      return false;
    }
    return true;
  };

  const handleAnalyzeText = async () => {
    if (!textInput.trim()) {
      toast.error("Please enter some text to analyze");
      return;
    }
    if (!checkApiKey()) return;
    if (!actor) {
      toast.error("Backend not ready, please wait...");
      return;
    }
    setTextLoading(true);
    setTextResult(null);
    try {
      const res = await actor.analyzeText(textInput.trim());
      setTextResult(res);
    } catch (err) {
      toast.error(
        `Analysis failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    } finally {
      setTextLoading(false);
    }
  };

  const handleAnalyzeUrl = async () => {
    if (!urlInput.trim()) {
      toast.error("Please enter a URL");
      return;
    }
    if (!checkApiKey()) return;
    if (!actor) {
      toast.error("Backend not ready, please wait...");
      return;
    }
    const url = urlInput.trim();
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      toast.error("Please enter a valid URL starting with http:// or https://");
      return;
    }
    setUrlLoading(true);
    setUrlResult(null);
    try {
      const res = await actor.analyzeUrl(url);
      setUrlResult(res);
    } catch (err) {
      toast.error(
        `URL analysis failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    } finally {
      setUrlLoading(false);
    }
  };

  return (
    <section
      id="demo"
      className="relative py-24 px-4 sm:px-6"
      data-ocid="demo.section"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 right-1/4 w-72 h-72 rounded-full animate-blob"
          style={{
            background:
              "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 scroll-reveal-item">
          <Badge className="mb-4 badge-accent">Live Demo</Badge>
          <h2 className="font-display text-4xl sm:text-5xl font-black mb-4">
            Try It <span className="gradient-text">Live</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Paste news text or a URL and get an instant AI-powered credibility
            analysis powered by Google Gemini.
          </p>
        </div>

        <Tabs defaultValue="text" className="w-full">
          <TabsList
            data-ocid="demo.tabs"
            className="grid w-full grid-cols-2 max-w-sm mx-auto mb-10 bg-muted/50 border border-border rounded-xl p-1 h-auto"
          >
            <TabsTrigger
              value="text"
              data-ocid="demo.text.tab"
              className="rounded-lg py-2 text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
            >
              <Search className="w-3.5 h-3.5 mr-1.5" /> Analyze Text
            </TabsTrigger>
            <TabsTrigger
              value="url"
              data-ocid="demo.url.tab"
              className="rounded-lg py-2 text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
            >
              <Globe className="w-3.5 h-3.5 mr-1.5" /> Analyze URL
            </TabsTrigger>
          </TabsList>

          {/* ── Text Tab ── */}
          <TabsContent value="text">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="glass-card rounded-2xl p-6 space-y-4 border border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Input Text
                    </span>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        data-ocid="demo.fake_sample.button"
                        onClick={() => {
                          setTextInput(SAMPLE_FAKE);
                          setTextResult(null);
                        }}
                        className="text-xs text-red-400 hover:text-red-300 font-semibold transition-colors"
                      >
                        Fake Sample
                      </button>
                      <span className="text-border">|</span>
                      <button
                        type="button"
                        data-ocid="demo.real_sample.button"
                        onClick={() => {
                          setTextInput(SAMPLE_REAL);
                          setTextResult(null);
                        }}
                        className="text-xs text-green-400 hover:text-green-300 font-semibold transition-colors"
                      >
                        Real Sample
                      </button>
                    </div>
                  </div>
                  <Textarea
                    data-ocid="demo.text.textarea"
                    value={textInput}
                    onChange={(e) => {
                      setTextInput(e.target.value);
                      setTextResult(null);
                    }}
                    placeholder="Paste a news article, headline, or social media post here..."
                    className="min-h-[200px] bg-background/50 border-border text-foreground placeholder:text-muted-foreground/50 resize-none focus:border-primary/50 rounded-xl text-sm leading-relaxed"
                  />
                  <Button
                    data-ocid="demo.analyze_text.button"
                    onClick={handleAnalyzeText}
                    disabled={textLoading || !textInput.trim()}
                    className="btn-primary w-full gap-2"
                  >
                    {textLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Analyzing
                        with Gemini AI...
                      </>
                    ) : (
                      <>
                        <Brain className="w-4 h-4" /> Analyze with AI
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 min-h-[320px] flex flex-col border border-border">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                  Analysis Results
                </span>
                <AnimatePresence mode="wait">
                  {textLoading && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      data-ocid="demo.text.loading_state"
                      className="flex-1 flex flex-col items-center justify-center gap-4"
                    >
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-2 border-primary/20 animate-spin-slow" />
                        <div
                          className="absolute inset-2 rounded-full border-2 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
                          style={{ animation: "spin 0.8s linear infinite" }}
                        />
                        <Brain className="absolute inset-0 m-auto w-6 h-6 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground animate-pulse">
                        Gemini AI is analyzing...
                      </p>
                    </motion.div>
                  )}
                  {!textLoading && !textResult && (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      data-ocid="demo.text.empty_state"
                      className="flex-1 flex flex-col items-center justify-center gap-3 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Search className="w-7 h-7 text-muted-foreground/40" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Paste text and click Analyze to see results
                      </p>
                      <p className="text-xs text-muted-foreground/50">
                        Powered by Google Gemini API
                      </p>
                    </motion.div>
                  )}
                  {!textLoading && textResult && (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex-1"
                    >
                      <ResultCard
                        result={textResult}
                        input={textInput}
                        onReset={() => setTextResult(null)}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </TabsContent>

          {/* ── URL Tab ── */}
          <TabsContent value="url">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="glass-card rounded-2xl p-6 space-y-4 border border-border">
                  <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground block">
                    Article URL
                  </span>
                  <div className="space-y-3">
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        data-ocid="demo.url.input"
                        value={urlInput}
                        onChange={(e) => {
                          setUrlInput(e.target.value);
                          setUrlResult(null);
                        }}
                        placeholder="https://example.com/news-article"
                        className="pl-9 bg-background/50 border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50"
                        onKeyDown={(e) =>
                          e.key === "Enter" && handleAnalyzeUrl()
                        }
                      />
                    </div>
                    <p className="text-xs text-muted-foreground/60">
                      Enter the full URL of any news article. The AI will fetch
                      and analyze its content.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["bbc.com/news", "reuters.com", "apnews.com"].map(
                        (s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => {
                              setUrlInput(`https://${s}`);
                              setUrlResult(null);
                            }}
                            className="text-xs px-2.5 py-1 rounded-full glass-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
                          >
                            {s}
                          </button>
                        ),
                      )}
                    </div>
                  </div>
                  <Button
                    data-ocid="demo.analyze_url.button"
                    onClick={handleAnalyzeUrl}
                    disabled={urlLoading || !urlInput.trim()}
                    className="btn-primary w-full gap-2"
                  >
                    {urlLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Fetching
                        &amp; Analyzing...
                      </>
                    ) : (
                      <>
                        <Globe className="w-4 h-4" /> Fetch &amp; Analyze URL
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 min-h-[320px] flex flex-col border border-border">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                  URL Analysis Results
                </span>
                <AnimatePresence mode="wait">
                  {urlLoading && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      data-ocid="demo.url.loading_state"
                      className="flex-1 flex flex-col items-center justify-center gap-4"
                    >
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-2 border-primary/20 animate-spin-slow" />
                        <div
                          className="absolute inset-2 rounded-full border-2 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
                          style={{ animation: "spin 0.8s linear infinite" }}
                        />
                        <Globe className="absolute inset-0 m-auto w-6 h-6 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground animate-pulse">
                        Fetching and analyzing URL...
                      </p>
                    </motion.div>
                  )}
                  {!urlLoading && !urlResult && (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      data-ocid="demo.url.empty_state"
                      className="flex-1 flex flex-col items-center justify-center gap-3 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Globe className="w-7 h-7 text-muted-foreground/40" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Enter a URL and click analyze
                      </p>
                    </motion.div>
                  )}
                  {!urlLoading && urlResult && (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex-1"
                    >
                      <ResultCard
                        result={urlResult}
                        input={urlInput}
                        onReset={() => setUrlResult(null)}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
