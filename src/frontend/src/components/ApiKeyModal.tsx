import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Key, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

interface ApiKeyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApiKeyModal({ open, onOpenChange }: ApiKeyModalProps) {
  const { actor } = useActor();
  const [apiKey, setApiKey] = useState(
    () => localStorage.getItem("tl-gemini-key") || "",
  );
  const [showKey, setShowKey] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!apiKey.trim()) {
      toast.error("Please enter a valid API key");
      return;
    }
    setSaving(true);
    try {
      if (actor) {
        await actor.setApiKey(apiKey.trim());
      }
      localStorage.setItem("tl-gemini-key", apiKey.trim());
      toast.success("Gemini API key saved successfully!");
      onOpenChange(false);
    } catch (err) {
      toast.error(
        `Failed to save API key: ${err instanceof Error ? err.message : String(err)}`,
      );
    } finally {
      setSaving(false);
    }
  };

  const handleClear = () => {
    setApiKey("");
    localStorage.removeItem("tl-gemini-key");
    toast.success("API key cleared");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-ocid="apikey.dialog"
        className="sm:max-w-md border-border bg-card"
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Key className="w-5 h-5 text-primary" />
            Gemini API Key
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter your Google Gemini API key to enable real AI-powered analysis.
            Your key is stored locally and sent securely to the backend.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label
              htmlFor="apikey-input"
              className="text-foreground text-sm font-medium"
            >
              API Key
            </Label>
            <div className="relative">
              <Input
                id="apikey-input"
                data-ocid="apikey.input"
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIza..."
                className="pr-10 bg-input border-border text-foreground placeholder:text-muted-foreground font-mono text-sm"
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Toggle key visibility"
              >
                {showKey ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="rounded-lg bg-primary/5 border border-primary/20 p-3 text-xs text-muted-foreground">
            <p className="font-semibold text-primary mb-1">
              How to get a Gemini API key:
            </p>
            <ol className="list-decimal list-inside space-y-1">
              <li>
                Visit <span className="text-primary">aistudio.google.com</span>
              </li>
              <li>Sign in with your Google account</li>
              <li>
                Click &quot;Get API Key&quot; → &quot;Create API Key&quot;
              </li>
              <li>Copy and paste it here</li>
            </ol>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button
            data-ocid="apikey.cancel_button"
            variant="ghost"
            onClick={() => onOpenChange(false)}
            className="text-muted-foreground hover:text-foreground"
          >
            Cancel
          </Button>
          {apiKey && (
            <Button
              data-ocid="apikey.delete_button"
              variant="outline"
              onClick={handleClear}
              className="border-destructive/50 text-destructive hover:bg-destructive/10"
            >
              Clear Key
            </Button>
          )}
          <Button
            data-ocid="apikey.save_button"
            onClick={handleSave}
            disabled={saving || !apiKey.trim()}
            className="btn-primary"
          >
            {saving && <Loader2 className="mr-2 w-4 h-4 animate-spin" />}
            {saving ? "Saving..." : "Save Key"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
