import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best AI Story Generators in 2025 — Compared | AI Story Generator",
  description: "We tested the top AI story generators including NovelAI, Sudowrite, and others. See how AI Story Generator stacks up against the competition in 2025.",
};

export default function BestAIStoryGeneratorPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <span className="text-2xl">✨</span>
              <span className="font-bold text-xl text-foreground">AI Story Generator</span>
            </a>
            
            <div className="flex items-center space-x-4">
              <a href="/blog" className="text-muted hover:text-foreground transition-colors">← Back to Blog</a>
              <a href="/" className="text-muted hover:text-foreground transition-colors">Home</a>
              <a href="/ai-free-story-generator" className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors">
                Try Free
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Best AI Story Generators in 2025 — Compared
          </h1>
          <p className="text-xl text-muted mb-8 leading-relaxed">
            We tested the top AI story generators — here's what we found.
          </p>
          <p className="text-lg text-foreground mb-8">
            See how <span className="font-semibold text-primary">AI Story Generator</span> stacks against NovelAI, Sudowrite, and others.
          </p>
        </div>
      </section>

      {/* Simple Content */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-8 shadow-sm border border-border">
            <h2 className="text-2xl font-bold mb-4">Testing Simple Page Load</h2>
            <p className="text-muted">
              This is a simplified version of the blog page to test if the complex content was causing the useContext error.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
