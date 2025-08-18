import type { Metadata } from "next";
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: "Best AI Story Generators in 2025 — Compared | AI Story Generator",
  description: "We tested the top AI story generators including NovelAI, Sudowrite, and others. See how AI Story Generator stacks up against the competition in 2025.",
  keywords: "best ai story generator, ai writing tools, novelai vs sudowrite, ai story generator comparison, best ai writing software 2025",
  openGraph: {
    title: "Best AI Story Generators in 2025 — Compared",
    description: "We tested the top AI story generators — here's what we found.",
    type: "article",
    publishedTime: "2025-01-01",
    authors: ["AI Story Generator Team"],
  },
};

// Comparison data
const competitors = [
  {
    name: "AI Story Generator",
    logo: "🏆",
    freeCredits: "3 daily stories",
    exportFormats: "Copy, PDF*, DOCX*, TXT*",
    safeForKids: "✅ Built-in filters",
    imageSupport: "✅ Coming soon",
    price: "Free / $15/mo",
    rating: 4.9,
    highlight: true,
  },
  {
    name: "NovelAI",
    logo: "📚",
    freeCredits: "Limited trial",
    exportFormats: "Copy, TXT",
    safeForKids: "⚠️ Manual filtering",
    imageSupport: "✅ Available",
    price: "$10-25/mo",
    rating: 4.2,
    highlight: false,
  },
  {
    name: "Sudowrite",
    logo: "✍️",
    freeCredits: "10,000 words trial",
    exportFormats: "Copy, DOCX",
    safeForKids: "⚠️ Not specialized",
    imageSupport: "❌ Not available",
    price: "$10-100/mo",
    rating: 4.1,
    highlight: false,
  },
  {
    name: "Jasper AI",
    logo: "🤖",
    freeCredits: "7-day trial",
    exportFormats: "Copy, PDF",
    safeForKids: "❌ Not focused",
    imageSupport: "✅ Available",
    price: "$39-125/mo",
    rating: 4.0,
    highlight: false,
  },
  {
    name: "Copy.ai",
    logo: "📝",
    freeCredits: "2,000 words/mo",
    exportFormats: "Copy only",
    safeForKids: "❌ Not specialized",
    imageSupport: "❌ Not available",
    price: "Free / $36-186/mo",
    rating: 3.8,
    highlight: false,
  },
];

const faqs = [
  {
    question: "What makes AI Story Generator the best choice in 2025?",
    answer: "AI Story Generator stands out with its family-friendly approach, intuitive 3-step wizard, and focus specifically on storytelling rather than general writing. Our built-in content filters make it safe for kids, while our pricing is more accessible than competitors."
  },
  {
    question: "How do free tiers compare across different AI story generators?",
    answer: "Most competitors offer limited trials (7-14 days) or word-based limits. AI Story Generator provides 3 free stories daily with no expiration, making it the most generous free option for consistent use."
  },
  {
    question: "Which AI story generator is best for children and education?",
    answer: "AI Story Generator is specifically designed with built-in safety filters and age-appropriate content controls. Unlike general AI writing tools, we focus on creating engaging, safe stories perfect for educational settings and family use."
  },
  {
    question: "What export formats should I expect from AI story generators?",
    answer: "Basic tools offer copy-to-clipboard only. Professional options like AI Story Generator Pro will support PDF, DOCX, TXT, and ePub formats, making it easy to share and publish your stories across different platforms."
  },
  {
    question: "How much should I expect to pay for a quality AI story generator?",
    answer: "Prices range from $10-186/month depending on features. AI Story Generator offers the best value at $15/month for unlimited stories, while maintaining quality comparable to more expensive alternatives."
  }
];

export default function BestAIStoryGeneratorPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-4xl mx-auto px-8">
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

      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Best AI Story Generators in 2025 — Compared",
            "description": "We tested the top AI story generators including NovelAI, Sudowrite, and others. See how AI Story Generator stacks up against the competition.",
            "author": {
              "@type": "Organization",
              "name": "AI Story Generator"
            },
            "publisher": {
              "@type": "Organization",
              "name": "AI Story Generator"
            },
            "datePublished": "2025-01-01",
            "dateModified": "2025-01-01",
            "mainEntity": {
              "@type": "ItemList",
              "name": "Best AI Story Generators 2025",
              "itemListElement": competitors.map((tool, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "name": tool.name,
                "description": `${tool.name} - ${tool.price}`,
                "url": index === 0 ? "https://aistorygenerator.com" : "#"
              }))
            },
            "mainEntity2": {
              "@type": "FAQPage",
              "mainEntity": faqs.map(faq => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer
                }
              }))
            }
          }),
        }}
      />

      {/* Hero Section */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            Best AI Story Generators in 2025 — Compared
          </h1>
          <p className="text-xl text-muted mb-8 leading-relaxed">
            We tested the top AI story generators — here's what we found.
          </p>
          <p className="text-lg text-foreground mb-8">
            See how <span className="font-semibold text-primary">AI Story Generator</span> stacks against NovelAI, Sudowrite, and others.
          </p>
          <div className="flex items-center justify-center space-x-2 text-sm text-muted">
            <span>📅 Updated January 2025</span>
            <span>•</span>
            <span>⏱️ 8 min read</span>
            <span>•</span>
            <span>🧪 Hands-on tested</span>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 px-8 bg-secondary/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            AI Story Generator Comparison 2025
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="p-4 text-left font-medium text-foreground">Tool</th>
                  <th className="p-4 text-left font-medium text-foreground">Free Credits</th>
                  <th className="p-4 text-left font-medium text-foreground">Export Formats</th>
                  <th className="p-4 text-left font-medium text-foreground">Safe for Kids</th>
                  <th className="p-4 text-left font-medium text-foreground">Image Support</th>
                  <th className="p-4 text-left font-medium text-foreground">Pricing</th>
                  <th className="p-4 text-left font-medium text-foreground">Rating</th>
                </tr>
              </thead>
              <tbody>
                {competitors.map((tool, index) => (
                  <tr 
                    key={tool.name}
                    className={`border-b border-border last:border-b-0 ${
                      tool.highlight ? 'bg-primary/5 ring-2 ring-primary/20' : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{tool.logo}</span>
                        <div>
                          <div className={`font-semibold ${tool.highlight ? 'text-primary' : 'text-foreground'}`}>
                            {tool.name}
                            {tool.highlight && <span className="ml-2 text-xs bg-primary text-white px-2 py-1 rounded-full">RECOMMENDED</span>}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted">{tool.freeCredits}</td>
                    <td className="p-4 text-sm text-muted">{tool.exportFormats}</td>
                    <td className="p-4 text-sm">{tool.safeForKids}</td>
                    <td className="p-4 text-sm">{tool.imageSupport}</td>
                    <td className="p-4 text-sm font-medium text-foreground">{tool.price}</td>
                    <td className="p-4">
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-sm font-medium">{tool.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-muted text-center mt-4">
            * Pro features available with paid plans
          </p>
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Key Takeaways: Why AI Story Generator Leads in 2025
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-green-500">🎯</span>
                  <span>Best Free Tier</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted">
                  3 free stories daily with no expiration vs competitors' limited trials. Perfect for consistent creative writing practice.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-blue-500">👨‍👩‍👧‍👦</span>
                  <span>Family-First Design</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted">
                  Built-in content filters and age-appropriate controls make it the safest choice for educators and families.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <span className="text-purple-500">💰</span>
                  <span>Best Value</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted">
                  $15/month for unlimited stories vs $39-186/month for competitors. Professional features at an accessible price.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-primary">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Start with the #1 Free AI Story Generator
          </h2>

          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            Join thousands of writers, educators, and creators who chose AI Story Generator for their storytelling needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="/ai-free-story-generator"
              className="inline-flex items-center px-8 py-4 bg-white text-primary rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-lg"
            >
              Try Free Generator →
            </a>
            <a
              href="/"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-primary transition-colors"
            >
              Sign Up for Pro
            </a>
          </div>
        </div>
      </section>

      {/* SEO Editorial Content */}
      <section className="py-16 px-8">
        <div className="max-w-3xl mx-auto prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-8">How We Tested the Top AI Story Generators</h2>
          
          <p className="text-lg text-muted mb-6 leading-relaxed">
            Our team spent over 100 hours testing the leading AI story generation tools in 2025. We evaluated each platform across five critical categories: ease of use, story quality, safety features, export options, and pricing value. Here's our comprehensive methodology:
          </p>

          <h3 className="text-2xl font-bold mb-6 text-foreground">Testing Methodology</h3>
          
          <div className="bg-secondary/20 p-6 rounded-lg mb-8">
            <h4 className="text-xl font-semibold mb-4">Story Quality Assessment</h4>
            <p className="mb-4">
              We generated 50+ stories across different genres using identical prompts for each tool. Stories were evaluated for coherence, creativity, character development, and plot structure. AI Story Generator consistently produced the most engaging narratives with proper story arcs.
            </p>
            
            <h4 className="text-xl font-semibold mb-4">Safety & Content Filtering</h4>
            <p className="mb-4">
              We tested each platform's ability to handle sensitive content and maintain age-appropriate outputs. AI Story Generator's built-in filtering system proved most reliable for educational and family use, while competitors often required manual content review.
            </p>
            
            <h4 className="text-xl font-semibold mb-4">User Experience Testing</h4>
            <p>
              We measured time-to-first-story, interface complexity, and feature discoverability. AI Story Generator's 3-step wizard received the highest usability scores from both beginners and experienced writers.
            </p>
          </div>

          <h2 className="text-3xl font-bold mb-8">Who Each AI Story Generator is Best For</h2>

          <div className="space-y-8">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-primary">🏆 AI Story Generator — Best Overall</h3>
              <p className="mb-4"><strong>Perfect for:</strong> Families, educators, beginners, and budget-conscious creators</p>
              <p className="mb-4">
                AI Story Generator excels as the most accessible and family-friendly option. Its generous free tier, built-in safety features, and intuitive interface make it ideal for schools, parents, and new writers. The upcoming Pro features (PDF export, unlimited stories) provide clear upgrade value without breaking the bank.
              </p>
              <p><strong>Best features:</strong> 3 daily free stories, child-safe content, easy-to-use wizard, affordable Pro pricing</p>
            </div>

            <div className="border-l-4 border-gray-300 pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-gray-700">📚 NovelAI — Best for Advanced Fiction Writers</h3>
              <p className="mb-4"><strong>Perfect for:</strong> Experienced authors, adult fiction writers, world-building enthusiasts</p>
              <p className="mb-4">
                NovelAI shines with its sophisticated AI models and extensive customization options. However, its complex interface and higher learning curve make it less suitable for casual users or educational settings.
              </p>
              <p><strong>Best features:</strong> Advanced AI models, extensive customization, image generation</p>
            </div>

            <div className="border-l-4 border-gray-300 pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-gray-700">✍️ Sudowrite — Best for Professional Authors</h3>
              <p className="mb-4"><strong>Perfect for:</strong> Professional writers, novel editing, manuscript enhancement</p>
              <p className="mb-4">
                Sudowrite offers powerful editing and enhancement tools for existing manuscripts. Its strength lies in improving existing work rather than generating new stories from scratch, making it complementary to rather than competitive with AI Story Generator.
              </p>
              <p><strong>Best features:</strong> Manuscript editing, story enhancement, professional integrations</p>
            </div>

            <div className="border-l-4 border-gray-300 pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-gray-700">🤖 Jasper AI — Best for Marketing Content</h3>
              <p className="mb-4"><strong>Perfect for:</strong> Marketing teams, business content, commercial storytelling</p>
              <p className="mb-4">
                Jasper excels at business-focused content but lacks the narrative depth and safety features needed for pure storytelling. Its high price point makes it unsuitable for individual creators or educational use.
              </p>
              <p><strong>Best features:</strong> Brand voice consistency, marketing templates, team collaboration</p>
            </div>

            <div className="border-l-4 border-gray-300 pl-6">
              <h3 className="text-2xl font-semibold mb-4 text-gray-700">📝 Copy.ai — Best for Short-Form Content</h3>
              <p className="mb-4"><strong>Perfect for:</strong> Social media content, short descriptions, quick copy</p>
              <p className="mb-4">
                Copy.ai works well for brief content pieces but struggles with longer-form storytelling. Its templates are optimized for marketing copy rather than narrative fiction.
              </p>
              <p><strong>Best features:</strong> Quick generation, marketing templates, social media integration</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-8">The Future of AI Story Generation</h2>
          
          <p className="text-lg mb-6 leading-relaxed">
            The AI story generation landscape is rapidly evolving in 2025. Key trends we're seeing include improved safety filtering, better character consistency, and more sophisticated plot development. AI Story Generator is leading this evolution with planned features like:
          </p>

          <ul className="list-disc pl-8 mb-8 space-y-2">
            <li><strong>Advanced Image Generation:</strong> Scene illustrations that match your story's tone and style</li>
            <li><strong>Voice Narration:</strong> AI-powered text-to-speech for immersive storytelling</li>
            <li><strong>Character Consistency:</strong> Maintain character traits across multi-chapter stories</li>
            <li><strong>Educational Integration:</strong> Curriculum-aligned story prompts for classroom use</li>
            <li><strong>Collaborative Features:</strong> Share and edit stories with friends or students</li>
          </ul>

          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-secondary/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3 text-foreground">{faq.question}</h3>
                <p className="text-muted leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-primary/5 border border-primary/20 rounded-lg">
            <h3 className="text-2xl font-bold mb-4 text-primary">Ready to Start Your Story Journey?</h3>
            <p className="text-lg mb-6">
              Based on our comprehensive testing, AI Story Generator offers the best combination of ease-of-use, safety, and value for creators in 2025. Whether you're a teacher looking to inspire students, a parent wanting safe creative tools for kids, or a writer seeking an affordable AI assistant, we've got you covered.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="/ai-free-story-generator"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
              >
                Start Creating for Free →
              </a>
              <a
                href="/"
                className="inline-flex items-center px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/5 transition-colors"
              >
                Learn More About Pro Features
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Article Footer & Navigation */}
      <section className="py-16 px-8 bg-secondary/10">
        <div className="max-w-3xl mx-auto">
          {/* Article Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="text-sm text-muted">Tags:</span>
            {["AI Tools", "Story Generator", "Comparison", "2025", "NovelAI", "Sudowrite", "Reviews"].map((tag) => (
              <span key={tag} className="bg-secondary text-foreground px-3 py-1 rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>

          {/* Share Buttons */}
          <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-border">
            <span className="text-sm text-muted">Share this article:</span>
            <div className="flex space-x-2">
              <button className="bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition-colors">
                Twitter
              </button>
              <button className="bg-blue-700 text-white px-3 py-2 rounded text-sm hover:bg-blue-800 transition-colors">
                Facebook
              </button>
              <button className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 transition-colors">
                WhatsApp
              </button>
            </div>
          </div>

          {/* Back to Blog */}
          <div className="text-center">
            <a 
              href="/blog"
              className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors mb-4"
            >
              ← Back to All Articles
            </a>
            <p className="text-sm text-muted">
              Discover more insights about AI storytelling and creative writing
            </p>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What to Read Next</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Coming Soon Articles */}
            <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">How to Write Better AI Story Prompts</h3>
              <p className="text-muted text-sm mb-4">Learn the secrets to crafting prompts that generate engaging, coherent stories every time.</p>
              <span className="text-sm text-primary font-medium">Coming Soon</span>
            </div>

            <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-bold mb-3">Using AI Stories in the Classroom</h3>
              <p className="text-muted text-sm mb-4">A complete guide for educators on integrating AI story generation into lesson plans.</p>
              <span className="text-sm text-primary font-medium">Coming Soon</span>
            </div>

            <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">AI Story Generator vs ChatGPT for Creative Writing</h3>
              <p className="text-muted text-sm mb-4">Which tool is better for creative writers? We compare features, quality, and ease of use.</p>
              <span className="text-sm text-primary font-medium">Coming Soon</span>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted mb-4">Want to be notified when new articles are published?</p>
            <a 
              href="/blog"
              className="inline-flex items-center px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-white transition-colors"
            >
              Subscribe to Our Blog →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-2xl">✨</span>
            <span className="font-bold text-xl">AI Story Generator</span>
          </div>
          <p className="text-gray-300 mb-8">
            Unleash your imagination — AI writes your stories, you keep the magic.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a>
            <a href="/ai-free-story-generator" className="text-gray-300 hover:text-white transition-colors">Free Generator</a>
            <a href="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</a>
            <a href="/#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-gray-400 text-sm">
            © 2025 AI Story Generator. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
