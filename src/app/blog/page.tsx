import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: "AI Story Generator Blog — Tips, Guides & Industry Insights",
  description: "Discover the latest in AI storytelling, creative writing tips, and industry insights. Learn how to make the most of AI story generation tools.",
};

const blogPosts = [
  {
    title: "Best AI Story Generators in 2025 — Compared",
    slug: "best-ai-story-generator-2025",
    excerpt: "We tested the top AI story generators including NovelAI, Sudowrite, and others. See how AI Story Generator stacks up against the competition.",
    publishDate: "January 1, 2025",
    readTime: "8 min read",
    category: "Reviews",
    featured: true,
    tags: ["AI Tools", "Comparison", "Reviews", "Best Practices"]
  },
  // Future blog posts can be added here
];

export default function BlogPage() {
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
              <a href="/" className="text-muted hover:text-foreground transition-colors">Home</a>
              <a href="/ai-free-story-generator" className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors">
                Try Free
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Blog Header */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
            AI Story Generator Blog
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto mb-8 leading-relaxed">
            Discover the latest in AI storytelling, creative writing tips, and industry insights.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="pb-16 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Featured Article</h2>
          
          {blogPosts.filter(post => post.featured).map((post) => (
            <Card key={post.slug} className="mb-8 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="md:flex">
                <div className="md:flex-1 p-8">
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-sm text-muted">{post.publishDate}</span>
                    <span className="text-sm text-muted">•</span>
                    <span className="text-sm text-muted">{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-muted text-lg leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.map((tag) => (
                      <span key={tag} className="bg-secondary text-foreground px-2 py-1 rounded text-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <a 
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
                  >
                    Read Full Article →
                  </a>
                </div>
                
                <div className="md:w-80 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📊</div>
                    <p className="text-foreground font-medium">Comprehensive Review</p>
                    <p className="text-sm text-muted">5 tools tested</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* All Posts */}
      <section className="py-16 px-4 bg-secondary/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Latest Articles</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                      {post.category}
                    </span>
                    <span className="text-sm text-muted">{post.readTime}</span>
                  </div>
                  
                  <CardTitle className="leading-tight">
                    {post.title}
                  </CardTitle>
                  
                  <CardDescription className="text-sm text-muted">
                    {post.publishDate}
                  </CardDescription>
                </CardHeader>
                
                <CardContent>
                  <p className="text-muted mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <a 
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-primary hover:text-primary-hover font-medium transition-colors"
                  >
                    Read More →
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Coming Soon */}
          <div className="text-center mt-16 p-8 border-2 border-dashed border-border rounded-lg">
            <div className="text-4xl mb-4">✍️</div>
            <h3 className="text-xl font-bold text-foreground mb-2">More Articles Coming Soon</h3>
            <p className="text-muted mb-6">
              We're working on more helpful guides about AI storytelling, creative writing tips, and tool comparisons.
            </p>
            <a 
              href="/ai-free-story-generator"
              className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
            >
              Try Our Story Generator While You Wait →
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            Stay Updated with AI Storytelling
          </h2>
          <p className="text-xl text-muted mb-8">
            Get the latest articles, tips, and updates delivered to your inbox.
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-sm text-muted mt-2">No spam. Unsubscribe anytime.</p>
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
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-gray-400 text-sm">
            © 2025 AI Story Generator. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
