import { Button } from "@/components/ui/button";
import { Key, Menu, Moon, Search, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenApiKey: () => void;
  hasApiKey: boolean;
}

export function Navbar({
  isDark,
  onToggleTheme,
  onOpenApiKey,
  hasApiKey,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "Demo", href: "#demo" },
    { label: "Compare", href: "#compare" },
    { label: "History", href: "#history" },
    { label: "Features", href: "#features" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-2xl border-b border-border shadow-lg"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-[0_0_16px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_24px_rgba(99,102,241,0.6)] transition-shadow">
                <Search className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
            </div>
            <span className="font-display font-black text-lg gradient-text tracking-tight">
              TruthLens AI
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                data-ocid={`nav.${l.label.toLowerCase()}.link`}
                className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              data-ocid="nav.theme.toggle"
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              className="text-muted-foreground hover:text-foreground w-9 h-9"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
            <Button
              data-ocid="nav.apikey.button"
              variant="outline"
              size="sm"
              onClick={onOpenApiKey}
              className={`gap-1.5 text-xs border-border ${
                hasApiKey
                  ? "text-green-400 border-green-500/30 bg-green-500/5 hover:bg-green-500/10"
                  : "text-amber-400 border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10"
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              {hasApiKey ? "API Key ✓" : "Set API Key"}
            </Button>
            <a href="#demo">
              <Button
                data-ocid="nav.cta.button"
                className="btn-primary text-sm px-4 py-2 h-9"
              >
                Try Demo
              </Button>
            </a>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              className="text-muted-foreground w-8 h-8"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              data-ocid="nav.menu.toggle"
              className="text-muted-foreground hover:text-foreground p-1"
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <Button
                data-ocid="nav.mobile.apikey.button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenApiKey();
                }}
                className="mt-2 gap-1.5 border-border text-muted-foreground w-full"
              >
                <Key className="w-3.5 h-3.5" />
                {hasApiKey ? "API Key Set ✓" : "Set API Key"}
              </Button>
              <Button
                data-ocid="nav.mobile.cta.button"
                className="btn-primary w-full mt-1"
                onClick={() => {
                  setMenuOpen(false);
                  document
                    .getElementById("demo")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Try Demo
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
