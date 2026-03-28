import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ApiKeyModal } from "./components/ApiKeyModal";
import { CompareSection } from "./components/CompareSection";
import { CustomCursor } from "./components/CustomCursor";
import { DemoSection } from "./components/DemoSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { HistorySection } from "./components/HistorySection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { ImpactStats } from "./components/ImpactStats";
import { Navbar } from "./components/Navbar";
import { useActor } from "./hooks/useActor";
import { useDarkMode } from "./hooks/useDarkMode";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1 } },
});

function AppContent() {
  const { isDark, toggle: toggleTheme } = useDarkMode();
  const [apiKeyModalOpen, setApiKeyModalOpen] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const { actor } = useActor();

  useEffect(() => {
    const key = localStorage.getItem("tl-gemini-key");
    setHasApiKey(!!key);
    if (key && actor) {
      actor.setApiKey(key).catch(() => {});
    }
  }, [actor]);

  const handleModalChange = (open: boolean) => {
    setApiKeyModalOpen(open);
    if (!open) {
      const key = localStorage.getItem("tl-gemini-key");
      setHasApiKey(!!key);
      if (key) toast.success("API key is active. Real AI analysis enabled!");
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <CustomCursor />

      {/* Warning banner */}
      <AnimatePresence>
        {!hasApiKey && (
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            className="fixed top-0 left-0 right-0 z-40 bg-amber-500/90 backdrop-blur-sm text-black text-xs font-semibold py-2 px-4 text-center"
          >
            &#9888;&#65039; No Gemini API key set  — 
            <button
              type="button"
              onClick={() => setApiKeyModalOpen(true)}
              data-ocid="warning.apikey.button"
              className="underline font-bold hover:opacity-80 transition-opacity"
            >
              Click here to add your key
            </button>
             — analyses will fail without it.
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenApiKey={() => setApiKeyModalOpen(true)}
        hasApiKey={hasApiKey}
      />

      <main style={{ paddingTop: !hasApiKey ? "28px" : "0" }}>
        <HeroSection onOpenApiKey={() => setApiKeyModalOpen(true)} />
        <DemoSection />
        <CompareSection />
        <HowItWorksSection />
        <FeaturesSection />
        <HistorySection />
        <ImpactStats />
      </main>

      <Footer />

      <ApiKeyModal open={apiKeyModalOpen} onOpenChange={handleModalChange} />

      {/* Floating settings gear */}
      <motion.button
        type="button"
        data-ocid="settings.open_modal_button"
        onClick={() => setApiKeyModalOpen(true)}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full btn-primary flex items-center justify-center shadow-[0_0_24px_rgba(99,102,241,0.4)] hover:shadow-[0_0_32px_rgba(99,102,241,0.6)] transition-shadow"
        aria-label="Open API key settings"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          role="img"
          aria-label="Settings gear icon"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      </motion.button>

      <Toaster
        position="bottom-right"
        toastOptions={{
          classNames: {
            toast: "bg-card border-border text-foreground",
            description: "text-muted-foreground",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
