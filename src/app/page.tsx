import StoryGenerator from '@/components/story-generator';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <span className="text-2xl">✨</span>
              <span className="font-bold text-xl text-foreground">AI Story Generator</span>
            </div>
            
            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <a href="#how-it-works" className="text-muted hover:text-foreground transition-colors">How It Works</a>
              <a href="#features" className="text-muted hover:text-foreground transition-colors">Features</a>
              <a href="#pricing" className="text-muted hover:text-foreground transition-colors">Pricing</a>
              <a href="/ai-story-generator-for-kids" className="text-muted hover:text-foreground transition-colors flex items-center space-x-1">
                <span>👶</span>
                <span>For Kids</span>
              </a>
              <a href="/blog/best-ai-story-generator-2025" className="text-muted hover:text-foreground transition-colors">Blog</a>
              <a 
                href="/ai-free-story-generator" 
                className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
              >
                Try Free
              </a>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="text-muted hover:text-foreground">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            AI Story Generator — Instantly Create Stories with AI
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto mb-8 leading-relaxed">
            From bedtime tales to epic novels, draft your next story in seconds.
          </p>
          <p className="text-2xl text-primary font-medium max-w-2xl mx-auto mb-8">
            Unleash your imagination — AI writes your stories, you keep the magic.
          </p>
          
          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="/ai-free-story-generator" 
              className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-lg"
            >
              Try Free — No Sign-up Required
          </a>
          <a
              href="/ai-story-generator-for-kids" 
              className="inline-flex items-center px-8 py-4 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors shadow-lg"
            >
              👶 Safe Stories for Kids
            </a>
          <a
              href="#pricing" 
              className="inline-flex items-center px-8 py-4 bg-white border-2 border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-colors"
            >
              See Pricing
            </a>
          </div>

          {/* Visual Demo Placeholder */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-border">
              <div className="bg-secondary/30 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">✨</div>
                <div className="typewriter text-lg font-mono">
                  Once upon a time, in a magical forest...
                </div>
                <p className="text-sm text-muted mt-4">Live demo of AI story generation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted text-lg">
              Generate professional stories in three simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Choose Genre & Theme</h3>
              <p className="text-muted text-sm">Select your preferred genre, length, tone, and add custom prompts</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Generate Outline & Draft</h3>
              <p className="text-muted text-sm">AI creates a detailed outline with characters and plot structure</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Edit, Export & Share</h3>
              <p className="text-muted text-sm">Refine your story and export to multiple formats</p>
            </div>
          </div>
          
          <div className="text-center">
            <a href="/ai-free-story-generator" className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors shadow-lg">
              Try Free Generator
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Powerful Features for Every Storyteller
            </h2>
            <p className="text-muted text-lg">
              Everything you need to create amazing stories
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="font-semibold text-lg mb-3">Smart Outlines</h3>
              <p className="text-muted text-sm">AI generates detailed story outlines with plot structure and character development</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="text-4xl mb-4">👥</div>
              <h3 className="font-semibold text-lg mb-3">Rich Characters</h3>
              <p className="text-muted text-sm">Create compelling characters with unique traits, backstories, and dialogue</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="font-semibold text-lg mb-3">Multi-Chapter</h3>
              <p className="text-muted text-sm">Build complete novels with connected chapters and story continuity</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="text-4xl mb-4">📄</div>
              <h3 className="font-semibold text-lg mb-3">Easy Exports</h3>
              <p className="text-muted text-sm">Download your stories in PDF, DOCX, and other popular formats</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="font-semibold text-lg mb-3">Safe for Kids</h3>
              <p className="text-muted text-sm">Advanced content filtering ensures age-appropriate stories for children</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-border text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="font-semibold text-lg mb-3">Lightning Fast</h3>
              <p className="text-muted text-sm">Generate complete stories in under 60 seconds with our optimized AI</p>
            </div>
          </div>
        </div>
      </section>


      {/* Pricing Teaser */}
      <section id="pricing" className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-muted text-lg mb-12">
            Start free, upgrade when you're ready
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-4">Free Plan</h3>
              <div className="text-4xl font-bold text-primary mb-4">$0</div>
              <ul className="text-left space-y-3 text-muted mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>3 stories per day</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Short stories only</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Basic export options</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>No sign-up required</li>
              </ul>
              <a href="/ai-free-story-generator" className="block w-full py-3 px-6 bg-secondary text-foreground rounded-lg font-medium hover:bg-gray-200 transition-colors">
                Start Free
              </a>
            </div>
            
            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-primary relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">Most Popular</span>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Pro Plan</h3>
              <div className="text-4xl font-bold text-primary mb-4">$15<span className="text-lg text-muted">/mo</span></div>
              <ul className="text-left space-y-3 text-muted mb-8">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Unlimited stories</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>All story lengths</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Premium exports</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span>Priority support</li>
              </ul>
              <a href="#" className="block w-full py-3 px-6 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors">
                Upgrade to Pro
              </a>
            </div>
          </div>
          
          <div className="mt-12">
            <a href="#" className="inline-flex items-center text-primary hover:text-primary-hover font-medium">
              See detailed pricing and features →
            </a>
          </div>
        </div>
      </section>

      {/* Story Generator Section */}
      <section id="generator" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Start Creating Your Story
            </h2>
            <p className="text-muted text-lg">
              From idea to complete story in just three simple steps
            </p>
          </div>
          
          <StoryGenerator />
        </div>
      </section>

      {/* SEO Content Block */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">What is an AI Story Generator?</h2>
          <div className="prose prose-lg max-w-none text-muted leading-relaxed space-y-6">
            <p>
              An AI story generator is an advanced artificial intelligence tool that creates original stories based on your input parameters. 
              Using sophisticated natural language processing algorithms, these tools can generate everything from short bedtime stories 
              to full-length novels in various genres including fantasy, science fiction, mystery, romance, and children's literature.
            </p>
            <p>
              Our AI story generator stands out by offering a comprehensive three-step process: first, you configure your story parameters 
              including genre, length, tone, and point of view. Next, the AI creates a detailed outline with character development and 
              plot structure. Finally, it generates the complete story with professional-quality narrative flow.
            </p>
            <p>
              Whether you're a novelist looking to overcome writer's block, an educator creating engaging content for students, 
              or a content creator developing scripts for videos, our AI story generator provides the creative spark you need. 
              The tool is designed to be safe for all ages, with special filters for children's content and educational use.
            </p>
            <p>
              Best of all, you can try our AI story generator completely free with no sign-up required. Generate up to 3 stories 
              per day and experience the magic of AI-powered storytelling. For unlimited access and advanced features, 
              upgrade to our Pro plan starting at just $15 per month.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Is the AI story generator really free?</h3>
              <p className="text-muted leading-relaxed">
                Yes! You can generate up to 3 stories per day completely free with no sign-up required. 
                For unlimited stories and advanced features, upgrade to our Pro plan.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">What types of stories can I generate?</h3>
              <p className="text-muted leading-relaxed">
                Our AI supports multiple genres including fantasy, sci-fi, mystery, romance, horror, and children's stories. 
                You can customize length, tone, point of view, and reading age to create exactly what you need.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Is it safe for kids to use?</h3>
              <p className="text-muted leading-relaxed">
                Absolutely. Our AI story generator includes robust content filters and safety measures. 
                The children's mode ensures age-appropriate vocabulary and themes for young readers.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Can I export my stories?</h3>
              <p className="text-muted leading-relaxed">
                Yes! You can copy stories to your clipboard instantly. Pro users can export to multiple formats 
                including PDF, DOCX, and plain text files.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-3">How long does it take to generate a story?</h3>
              <p className="text-muted leading-relaxed">
                Most stories are generated in under 60 seconds. Short stories typically take 10-30 seconds, 
                while longer narratives may take up to a minute to complete.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Unleash your imagination — AI writes your stories, you keep the magic.
          </h2>
          
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Join our exclusive early access and get notified the moment we launch advanced features.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a 
              href="/ai-free-story-generator" 
              className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-lg"
            >
              Start Creating Stories →
        </a>
        <a
              href="#pricing" 
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-primary transition-colors"
            >
              View Pricing Plans
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-blue-100 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-white">✓</span>
              <span>No sign-up required</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-white">✓</span>
              <span>Free daily stories</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-white">✓</span>
              <span>Instant generation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-12 px-4 mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="font-bold text-xl text-foreground mb-4">AI Story Generator</h3>
              <p className="text-muted mb-4">
                Empowering every storyteller with AI. Unleash unlimited creative potential.
              </p>
              <div className="text-sm text-muted">
                © 2025 AI Story Generator. All rights reserved.
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Tools</h4>
              <ul className="space-y-2 text-muted text-sm">
                <li><a href="/ai-free-story-generator" className="hover:text-primary">AI Free Generator</a></li>
                <li><a href="/best-ai-story-generator" className="hover:text-primary">Best AI Story Generator</a></li>
                <li><a href="/for-kids" className="hover:text-primary">Stories for Kids</a></li>
                <li><a href="/with-pictures" className="hover:text-primary">Stories with Pictures</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-muted text-sm">
                <li><a href="/blog" className="hover:text-primary">Blog</a></li>
                <li><a href="/alternatives" className="hover:text-primary">Alternatives</a></li>
                <li><a href="#" className="hover:text-primary">API</a></li>
                <li><a href="#" className="hover:text-primary">Support</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-12 pt-8">
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted">
              <a href="#" className="hover:text-primary">Privacy Policy</a>
              <a href="#" className="hover:text-primary">Terms of Service</a>
              <a href="#" className="hover:text-primary">Cookie Policy</a>
              <a href="#" className="hover:text-primary">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
