import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Brain,
  Globe,
  ImageIcon,
  Loader2,
  Search,
  Upload,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import type { AnalysisResultData } from "./ResultCard";
import { ResultCard } from "./ResultCard";

const SAMPLE_FAKE =
  "SHOCKING: Scientists EXPOSE the biggest hoax of the century! They don't want you to know this miracle cure that big pharma has been hiding. Breaking news: this secret conspiracy has been exposed — the fraud is now revealed! You won't believe what they've been lying about. Share before they delete this!";

const SAMPLE_REAL =
  "According to a new study published in the New England Journal of Medicine, researchers at Johns Hopkins University have found evidence that a modified mRNA vaccine demonstrates 94% efficacy against severe illness. The research, conducted over 18 months with data from 45,000 participants, was reviewed by independent scientists. The university published these findings following rigorous peer review and FDA oversight.";

const SAMPLE_URL = "https://www.bbc.com/news/science-environment";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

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

  // Image tab
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageResult, setImageResult] = useState<AnalysisResultData | null>(
    null,
  );
  const [imageAnalysisNote, setImageAnalysisNote] = useState<string | null>(
    null,
  );
  const [imageLoading, setImageLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const checkApiKey = () => {
    const key = localStorage.getItem("tl-gemini-key");
    if (!key) {
      toast.error("Please set your Gemini API key first", {
        description: 'Click the "Set API Key" button in the navbar',
      });
      return null;
    }
    return key;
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

  const handleImageSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      toast.error("Image must be under 20MB");
      return;
    }
    setImageFile(file);
    setImageResult(null);
    setImageAnalysisNote(null);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleImageClear = () => {
    setImageFile(null);
    setImagePreview(null);
    setImageResult(null);
    setImageAnalysisNote(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleImageSelect(file);
  };

  const handleAnalyzeImage = async () => {
    if (!imageFile) return;
    const apiKey = checkApiKey();
    if (!apiKey) return;

    setImageLoading(true);
    setImageResult(null);
    setImageAnalysisNote(null);

    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          resolve(result.split(",")[1]);
        };
        reader.onerror = reject;
        reader.readAsDataURL(imageFile);
      });

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    inlineData: {
                      mimeType: imageFile.type,
                      data: base64,
                    },
                  },
                  {
                    text: 'You are a misinformation detection AI. Analyze this image carefully. If it contains text (like a news article, screenshot, or social media post), extract and fact-check the content. Also assess whether the image itself appears manipulated, AI-generated, or doctored. Respond ONLY with valid JSON in this exact format: {"verdict": "REAL|FAKE|SUSPICIOUS", "confidenceScore": 0-100, "credibilityScore": 0-100, "explanation": "...", "keyIndicators": ["..."], "factSources": ["..."], "imageAnalysis": "brief note on whether image appears manipulated"}',
                  },
                ],
              },
            ],
            generationConfig: { temperature: 0.1 },
          }),
        },
      );

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(
          (errData as { error?: { message?: string } })?.error?.message ||
            `API error: ${response.status}`,
        );
      }

      const data = await response.json();
      const rawText: string =
        (
          data as {
            candidates?: { content?: { parts?: { text?: string }[] } }[];
          }
        )?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

      const cleaned = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/```\s*$/i, "")
        .trim();

      const parsed = JSON.parse(cleaned) as {
        verdict?: string;
        confidenceScore?: number;
        credibilityScore?: number;
        explanation?: string;
        keyIndicators?: string[];
        factSources?: string[];
        imageAnalysis?: string;
      };

      const result: AnalysisResultData = {
        verdict: parsed.verdict ?? "SUSPICIOUS",
        confidenceScore: BigInt(
          Math.round(Number(parsed.confidenceScore ?? 50)),
        ),
        credibilityScore: BigInt(
          Math.round(Number(parsed.credibilityScore ?? 50)),
        ),
        explanation: parsed.explanation ?? "Analysis complete.",
        keyIndicators: Array.isArray(parsed.keyIndicators)
          ? parsed.keyIndicators
          : [],
        factSources: Array.isArray(parsed.factSources)
          ? parsed.factSources
          : [],
        timestamp: BigInt(Date.now()),
      };

      setImageResult(result);
      if (parsed.imageAnalysis) setImageAnalysisNote(parsed.imageAnalysis);
    } catch (err) {
      toast.error(
        `Image analysis failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    } finally {
      setImageLoading(false);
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
            Paste news text, a URL, or upload an image and get an instant
            AI-powered credibility analysis powered by Google Gemini.
          </p>
        </div>

        <Tabs defaultValue="text" className="w-full">
          <TabsList
            data-ocid="demo.tabs"
            className="grid w-full grid-cols-3 max-w-lg mx-auto mb-10 bg-muted/50 border border-border rounded-xl p-1 h-auto"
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
            <TabsTrigger
              value="image"
              data-ocid="demo.image.tab"
              className="rounded-lg py-2 text-sm font-semibold data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm"
            >
              <ImageIcon className="w-3.5 h-3.5 mr-1.5" /> Analyze Image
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

          {/* ── Image Tab ── */}
          <TabsContent value="image">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left: Upload */}
              <div className="space-y-4">
                <div className="glass-card rounded-2xl p-6 space-y-4 border border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Upload Image
                    </span>
                    {imageFile && (
                      <button
                        type="button"
                        data-ocid="demo.image.clear_button"
                        onClick={handleImageClear}
                        className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                      >
                        <X className="w-3 h-3" /> Clear
                      </button>
                    )}
                  </div>

                  {/* Hidden file input */}
                  <input
                    ref={fileInputRef}
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    data-ocid="demo.image.upload_button"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageSelect(file);
                    }}
                  />

                  {/* Drop zone: label wraps the hidden input for semantic click */}
                  <label
                    htmlFor={imageFile ? undefined : "image-upload"}
                    data-ocid="demo.image.dropzone"
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`block relative rounded-xl border-2 border-dashed transition-all overflow-hidden ${
                      imageFile
                        ? "border-primary/40 cursor-default"
                        : isDragging
                          ? "border-primary bg-primary/5 cursor-pointer"
                          : "border-border hover:border-primary/40 cursor-pointer"
                    }`}
                    style={{ minHeight: imageFile ? "auto" : "200px" }}
                  >
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Uploaded preview"
                        className="w-full object-contain rounded-xl"
                        style={{ maxHeight: "200px" }}
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
                        <div
                          className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                            isDragging ? "bg-primary/20" : "bg-muted"
                          }`}
                        >
                          <Upload
                            className={`w-6 h-6 transition-colors ${
                              isDragging
                                ? "text-primary"
                                : "text-muted-foreground/50"
                            }`}
                          />
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-foreground/70 font-medium">
                            Drop an image here
                          </p>
                          <p className="text-xs text-muted-foreground/50 mt-1">
                            or click to browse
                          </p>
                        </div>
                        <p className="text-[10px] text-muted-foreground/40">
                          JPG, PNG, WebP, GIF · max 20MB
                        </p>
                      </div>
                    )}
                  </label>

                  {/* File info */}
                  {imageFile && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 border border-border"
                    >
                      <ImageIcon className="w-4 h-4 text-primary flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-foreground truncate">
                          {imageFile.name}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {formatFileSize(imageFile.size)} ·{" "}
                          {imageFile.type.replace("image/", "").toUpperCase()}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {!imageFile && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full gap-2 border-border text-muted-foreground hover:text-foreground"
                    >
                      <Upload className="w-4 h-4" /> Browse Files
                    </Button>
                  )}

                  <Button
                    data-ocid="demo.analyze_image.button"
                    onClick={handleAnalyzeImage}
                    disabled={imageLoading || !imageFile}
                    className="btn-primary w-full gap-2"
                  >
                    {imageLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Analyzing
                        Image...
                      </>
                    ) : (
                      <>
                        <ImageIcon className="w-4 h-4" /> Analyze Image with AI
                      </>
                    )}
                  </Button>

                  <p className="text-[10px] text-muted-foreground/50 text-center">
                    Supports screenshots, news article images, social media
                    posts, and photos. AI detects manipulation and fact-checks
                    embedded text.
                  </p>
                </div>
              </div>

              {/* Right: Results */}
              <div className="glass-card rounded-2xl p-6 min-h-[320px] flex flex-col border border-border">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                  Image Analysis Results
                </span>
                <AnimatePresence mode="wait">
                  {imageLoading && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      data-ocid="demo.image.loading_state"
                      className="flex-1 flex flex-col items-center justify-center gap-4"
                    >
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full border-2 border-primary/20 animate-spin-slow" />
                        <div
                          className="absolute inset-2 rounded-full border-2 border-t-primary border-r-transparent border-b-transparent border-l-transparent"
                          style={{ animation: "spin 0.8s linear infinite" }}
                        />
                        <ImageIcon className="absolute inset-0 m-auto w-6 h-6 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground animate-pulse">
                        Gemini Vision is analyzing...
                      </p>
                    </motion.div>
                  )}
                  {!imageLoading && !imageResult && (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      data-ocid="demo.image.empty_state"
                      className="flex-1 flex flex-col items-center justify-center gap-3 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <ImageIcon className="w-7 h-7 text-muted-foreground/40" />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Upload an image and click Analyze
                      </p>
                      <p className="text-xs text-muted-foreground/50">
                        Powered by Gemini Vision API
                      </p>
                    </motion.div>
                  )}
                  {!imageLoading && imageResult && (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex-1 space-y-3"
                    >
                      <ResultCard
                        result={imageResult}
                        onReset={() => {
                          setImageResult(null);
                          setImageAnalysisNote(null);
                        }}
                      />
                      {imageAnalysisNote && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="text-xs italic text-muted-foreground/70 px-1"
                        >
                          🖼{" "}
                          <span className="font-medium">Image integrity:</span>{" "}
                          {imageAnalysisNote}
                        </motion.p>
                      )}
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
