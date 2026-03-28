import { Search } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const cols = [
    {
      title: "Product",
      links: ["Live Demo", "Compare Texts", "History", "Features"],
      hrefs: ["#demo", "#compare", "#history", "#features"],
    },
    {
      title: "Resources",
      links: ["How It Works", "API Docs", "Fact Sources", "Research"],
      hrefs: ["#how-it-works", "#", "#", "#"],
    },
    {
      title: "Project",
      links: ["About", "Hackathon 2025", "Privacy Policy", "ICP Network"],
      hrefs: ["#", "#", "#", "https://internetcomputer.org"],
    },
  ];

  return (
    <footer className="relative border-t border-border py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Search className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-black text-lg gradient-text">
                TruthLens AI
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered misinformation detection for a more truthful internet.
              Built on Internet Computer Protocol.
            </p>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg glass-card border border-primary/20 w-fit">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-muted-foreground font-medium">
                Built on Internet Computer
              </span>
            </div>
          </div>

          {/* Links */}
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-bold text-sm text-foreground mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link, i) => (
                  <li key={link}>
                    <a
                      href={col.hrefs[i]}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60">
            © {year}. Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground/50">
            <span>Powered by Google Gemini</span>
            <span>·</span>
            <span>Deployed on ICP</span>
            <span>·</span>
            <span>v2.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
