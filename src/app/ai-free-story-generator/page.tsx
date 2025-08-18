import type { Metadata } from "next";
import FreeStoryGenerator from '@/components/free-story-generator';

export const metadata: Metadata = {
  title: "AI Free Story Generator — No Sign Up Needed | AI Story Generator",
  description: "AI free story generator with no sign up required. Generate up to 3 free stories per day. Quick, safe, fun. Perfect for writers, educators, and content creators.",
};

export default function FreePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            AI Free Story Generator — No Sign Up Needed
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
            Generate up to 3 free AI stories per day. Quick, safe, fun.
          </p>
          <p className="text-lg text-primary font-medium mb-8">
            Try our AI free story generator — no email required.
          </p>

          {/* Free Story Generator Component */}
          <FreeStoryGenerator />
        </div>
      </section>

      {/* Why Upgrade Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Upgrade to Pro?
            </h2>
            <p className="text-muted text-lg">
              Get unlimited access and premium features
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-primary/10 rounded-xl p-6 mb-4">
                <div className="text-3xl mb-2">∞</div>
                <h3 className="font-semibold text-lg">Unlimited Drafts</h3>
              </div>
              <p className="text-muted text-sm">Generate as many stories as you want without daily limits</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-xl p-6 mb-4">
                <div className="text-3xl mb-2">📏</div>
                <h3 className="font-semibold text-lg">Longer Stories</h3>
              </div>
              <p className="text-muted text-sm">Create epic novels up to 5,000+ words per story</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-xl p-6 mb-4">
                <div className="text-3xl mb-2">📄</div>
                <h3 className="font-semibold text-lg">Export Formats</h3>
              </div>
              <p className="text-muted text-sm">Download your stories as PDF, DOCX, and other formats</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-xl p-6 mb-4">
                <div className="text-3xl mb-2">⚡</div>
                <h3 className="font-semibold text-lg">Priority Queue</h3>
              </div>
              <p className="text-muted text-sm">Skip the line with faster story generation</p>
            </div>
          </div>
          
          <div className="text-center">
            <a href="/#pricing" className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-lg">
              Upgrade to Pro — $15/month
            </a>
          </div>
        </div>
      </section>

      {/* SEO Content Block */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">Why Use an AI Free Story Generator?</h2>
          <div className="prose prose-lg max-w-none text-muted leading-relaxed space-y-6">
            <p>
              An AI free story generator is the perfect starting point for anyone looking to explore AI-powered creative writing 
              without any upfront commitment. Our AI free story generator allows you to create up to 3 unique stories per day, 
              giving you plenty of opportunity to test the capabilities of artificial intelligence in storytelling.
            </p>
            <p>
              Whether you're a beginner writer seeking inspiration, a parent looking for quick bedtime stories, or an educator 
              needing creative content for your students, our AI free story generator provides instant access to professional-quality 
              narratives. No sign-up required means you can start generating stories immediately without sharing personal information.
            </p>
            <p>
              The AI free story generator includes all essential features: multiple genre options, customizable story length, tone control, 
              and the innovative three-step generation process. You'll experience the same advanced AI technology that powers 
              our premium version, with the only limitation being the daily story count and basic export options.
            </p>
            <p>
              Many users find that 3 free AI stories per day is sufficient for casual creative writing, brainstorming sessions, 
              or educational purposes. However, when you're ready to unlock unlimited creativity, seamless exports, and premium 
              features, upgrading to our Pro plan ensures you never hit a creative roadblock again.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Create Amazing Stories?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start with our AI free story generator today, no email required
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#generator" 
              className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-lg"
            >
              Generate Your Free AI Story
            </a>
            <a 
              href="/" 
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-primary transition-colors"
            >
              View All Features
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted mb-4">
            <a href="/" className="hover:text-primary">Home</a>
            <a href="/#pricing" className="hover:text-primary">Pricing</a>
            <a href="/#faq" className="hover:text-primary">FAQ</a>
            <a href="/best-ai-story-generator" className="hover:text-primary">Best AI Story Generator</a>
          </div>
          <p className="text-sm text-muted">
            © 2025 AI Story Generator. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
