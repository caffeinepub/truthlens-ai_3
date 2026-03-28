# TruthLens AI

## Current State
New project -- no existing code.

## Requested Changes (Diff)

### Add
- Full TruthLens AI web app with Motoko backend + React frontend
- Backend: HTTP outcalls to Google Gemini API for real AI-powered misinformation detection
- Backend stores analysis history per session
- Text analysis: classify news as Real / Fake / Suspicious with confidence score, explanation, and credibility score 0-100
- URL analysis: fetch article content from a URL and analyze it
- Side-by-side comparison: analyze two texts and compare results
- Session history: store and retrieve past analyses
- Frontend: full SaaS-level UI with dark theme, blue/purple gradients, glassmorphism
- Mouse effects: custom glowing cursor, parallax depth effect on sections, particle trails
- Dark/light mode toggle
- Share result: copy shareable summary to clipboard
- Export result as image (html2canvas or similar)
- Fact sources panel: display referenced fact-check databases per result
- All interactive buttons fully wired
- Sections: Hero, Live Demo (text + URL tabs), How It Works, Features, Session History, Impact Stats, Footer

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Select `http-outcalls` component for Gemini API calls
2. Generate Motoko backend with:
   - `analyzeText(text: Text) : async AnalysisResult` -- calls Gemini API
   - `analyzeUrl(url: Text) : async AnalysisResult` -- fetches URL content then analyzes
   - `getHistory() : async [AnalysisResult]` -- returns session history
   - `compareTexts(text1: Text, text2: Text) : async ComparisonResult`
3. Frontend:
   - Custom cursor with glow effect
   - Particle trail canvas overlay
   - Parallax scroll effects
   - Hero section with animated headline
   - Demo section with Text / URL tabs, analysis result card
   - Comparison tool
   - Session history panel
   - Feature grid
   - Impact stats with animated counters
   - Dark/light mode toggle
   - Share + Export buttons on result card
   - Fact sources panel in result
   - Footer
