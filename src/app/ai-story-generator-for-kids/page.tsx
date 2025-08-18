import type { Metadata } from "next";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import KidsStoryGenerator from '@/components/kids-story-generator';

export const metadata: Metadata = {
  title: "AI Story Generator for Kids — Safe, Fun, Educational | AI Story Generator",
  description: "Bedtime stories and short tales designed for children ages 6–12. Child-safe AI stories with moral lessons, perfect for parents and educators.",
  keywords: "ai story generator for kids, children's stories, bedtime stories, safe ai for kids, educational stories, kids story maker",
  openGraph: {
    title: "AI Story Generator for Kids — Safe, Fun, Educational",
    description: "Make bedtime magical with safe, AI‑generated stories for kids.",
    type: "website",
  },
};

const features = [
  {
    icon: "🛡️",
    title: "Child-Safe Vocabulary",
    description: "All stories use age-appropriate language and avoid scary or inappropriate content."
  },
  {
    icon: "🌟",
    title: "Moral Lessons",
    description: "Choose from friendship, kindness, honesty, courage, and other important values."
  },
  {
    icon: "📄",
    title: "Printable PDF",
    description: "Download and print stories for bedtime reading or classroom activities."
  },
  {
    icon: "🎨",
    title: "Colorful Characters",
    description: "Fun animal friends and magical creatures that kids love."
  },
  {
    icon: "📚",
    title: "Perfect Length",
    description: "Short, engaging stories perfect for attention spans of children ages 6-12."
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Parent Approved",
    description: "Designed with input from educators and child development experts."
  }
];

const testimonials = [
  {
    name: "Sarah M.",
    role: "Elementary Teacher",
    content: "My students love the moral lessons in these stories. It's become a daily classroom tradition!",
    rating: 5
  },
  {
    name: "Mike D.",
    role: "Parent of 3",
    content: "Finally, a safe AI tool for kids. The stories are creative and always teach good values.",
    rating: 5
  },
  {
    name: "Lisa K.",
    role: "Homeschool Mom",
    content: "Perfect for our creative writing time. The kids get so excited to hear their custom stories!",
    rating: 5
  }
];

const faqs = [
  {
    question: "Is it safe for kids to use?",
    answer: "Absolutely! Our AI is specifically trained on child-safe content with built-in filters to ensure all stories are age-appropriate. No scary, violent, or inappropriate content will ever appear."
  },
  {
    question: "Can I print the stories?",
    answer: "Yes! All stories can be downloaded as beautifully formatted PDFs, perfect for printing and keeping as bedtime story collections or classroom materials."
  },
  {
    question: "What age group is this designed for?",
    answer: "Our stories are perfect for children ages 6-12, with vocabulary and themes appropriate for elementary school students."
  },
  {
    question: "Do the stories always have moral lessons?",
    answer: "Yes! Every story includes a positive moral lesson like kindness, friendship, honesty, or courage - helping children learn important values while having fun."
  },
  {
    question: "How long are the stories?",
    answer: "Stories are typically 200-400 words - the perfect length for young attention spans and bedtime reading (about 2-3 minutes to read aloud)."
  }
];

export default function KidsStoryGeneratorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      {/* Navigation Bar */}
      <nav className="bg-white/90 backdrop-blur-md border-b border-purple-200">
        <div className="max-w-4xl mx-auto px-8">
          <div className="flex items-center justify-between h-16">
            <a href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <span className="text-2xl">✨</span>
              <span className="font-bold text-xl text-purple-800">AI Story Generator</span>
            </a>
            
            <div className="flex items-center space-x-4">
              <a href="/" className="text-purple-600 hover:text-purple-800 transition-colors">Home</a>
              <a href="/blog" className="text-purple-600 hover:text-purple-800 transition-colors">Blog</a>
              <a href="/ai-free-story-generator" className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
                Adult Stories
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
            "@type": "SoftwareApplication",
            "name": "AI Story Generator for Kids",
            "description": "Safe, educational AI story generator designed specifically for children ages 6-12",
            "applicationCategory": "EducationalApplication",
            "operatingSystem": "Web",
            "audience": {
              "@type": "Audience",
              "audienceType": "Children",
              "suggestedMinAge": 6,
              "suggestedMaxAge": 12
            },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "featureList": [
              "Child-safe vocabulary",
              "Moral lessons",
              "Printable PDF stories",
              "Age-appropriate content"
            ]
          }),
        }}
      />

      {/* Hero Section */}
      <section className="py-20 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-6">🌟📚✨</div>
          <h1 className="text-4xl md:text-5xl font-bold text-purple-800 mb-6 leading-tight">
            AI Story Generator for Kids — Safe, Fun, Educational
          </h1>
          <p className="text-xl text-purple-600 mb-8 leading-relaxed">
            Make bedtime magical with safe, AI‑generated stories for kids.
          </p>
          <p className="text-lg text-gray-600 mb-12">
            Bedtime stories and short tales designed for children ages 6–12.
          </p>
          
          <div className="bg-white/80 rounded-2xl p-2 inline-flex items-center space-x-4 mb-8">
            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-medium">✅ 100% Safe</span>
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-medium">🎓 Educational</span>
            <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-lg font-medium">🎨 Fun</span>
          </div>
        </div>
      </section>

      {/* Generator UI */}
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">
              Create Your Magic Story! ✨
            </h2>
            <p className="text-lg text-gray-600">
              Just answer a few fun questions and watch your story come to life!
            </p>
          </div>
          
          <KidsStoryGenerator />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-8 bg-white/60">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">
              Why Parents & Teachers Love Us 💖
            </h2>
            <p className="text-lg text-gray-600">
              Designed specifically for children with safety and learning in mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 border-purple-200 hover:border-purple-400 transition-colors bg-white/80">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-2">{feature.icon}</div>
                  <CardTitle className="text-purple-800">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Parent/Educator Section */}
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Safety Policies */}
            <div>
              <h2 className="text-3xl font-bold text-purple-800 mb-8">
                🛡️ Safety First
              </h2>
              <div className="bg-white/80 rounded-xl p-8 border-2 border-green-200">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Our Safety Promise</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 text-xl">✓</span>
                    <span>All content filtered for age-appropriateness</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 text-xl">✓</span>
                    <span>No scary, violent, or inappropriate themes</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 text-xl">✓</span>
                    <span>Positive moral lessons in every story</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 text-xl">✓</span>
                    <span>Developed with child development experts</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-green-600 text-xl">✓</span>
                    <span>No data collection from children</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Testimonials */}
            <div>
              <h2 className="text-3xl font-bold text-purple-800 mb-8">
                💬 What Parents Say
              </h2>
              <div className="space-y-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white/80 rounded-xl p-6 border-2 border-blue-200">
                    <div className="flex items-center mb-3">
                      <div className="flex text-yellow-400 text-lg">
                        {Array.from({length: testimonial.rating}, (_, i) => (
                          <span key={i}>⭐</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                    <div className="text-sm">
                      <span className="font-semibold text-purple-800">{testimonial.name}</span>
                      <span className="text-gray-500"> — {testimonial.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content Article */}
      <section className="py-16 px-8 bg-white/60">
        <div className="max-w-3xl mx-auto">
          <article className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-purple-800 mb-8">
              How to Use AI to Create Bedtime Stories for Kids
            </h2>
            
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Bedtime stories are a cherished tradition that helps children wind down, sparks their imagination, and creates lasting memories with parents. With AI story generation specifically designed for kids, creating personalized, safe, and educational bedtime stories has never been easier.
            </p>

            <h3 className="text-2xl font-semibold text-purple-700 mb-4">Why AI-Generated Stories Work for Children</h3>
            
            <p className="mb-6">
              Children love stories that feature them as the hero or include their favorite animals, toys, or interests. Traditional books, while wonderful, can't offer this level of personalization. AI story generators designed for kids can create unique tales that:
            </p>

            <ul className="list-disc pl-8 mb-6 space-y-2">
              <li>Feature your child's name and favorite things</li>
              <li>Include moral lessons you want to emphasize</li>
              <li>Match your child's reading level and interests</li>
              <li>Create new adventures every night</li>
            </ul>

            <h3 className="text-2xl font-semibold text-purple-700 mb-4">Getting Started: Simple Steps for Parents</h3>
            
            <div className="bg-purple-50 rounded-lg p-6 mb-6">
              <h4 className="text-xl font-semibold mb-3">Step 1: Choose Your Hero</h4>
              <p className="mb-4">
                Start by deciding who the main character will be. This could be your child, their favorite stuffed animal, or a friendly creature like a talking rabbit or wise owl. Children connect better with stories when they can relate to the main character.
              </p>

              <h4 className="text-xl font-semibold mb-3">Step 2: Pick a Moral Lesson</h4>
              <p className="mb-4">
                Select a value or lesson that's important to your family. Popular choices include kindness, sharing, honesty, courage, or friendship. The AI will weave this lesson naturally into the story's plot.
              </p>

              <h4 className="text-xl font-semibold mb-3">Step 3: Add Fun Details</h4>
              <p>
                Include elements your child loves - maybe they're fascinated by dinosaurs, love princesses, or are learning about space. These details make the story feel specially made for them.
              </p>
            </div>

            <h3 className="text-2xl font-semibold text-purple-700 mb-4">Safety Features That Matter</h3>
            
            <p className="mb-6">
              When choosing an AI story generator for children, safety should be your top priority. Look for platforms that offer:
            </p>

            <ul className="list-disc pl-8 mb-6 space-y-2">
              <li><strong>Content Filtering:</strong> Stories are automatically checked for age-appropriate language and themes</li>
              <li><strong>Positive Messaging:</strong> Every story promotes good values and positive behavior</li>
              <li><strong>No Scary Content:</strong> Filters prevent frightening or disturbing elements</li>
              <li><strong>Educational Value:</strong> Stories subtly teach important life lessons</li>
            </ul>

            <h3 className="text-2xl font-semibold text-purple-700 mb-4">Tips for Reading AI Stories with Your Child</h3>
            
            <p className="mb-6">
              Once you've generated a story, here are ways to make reading time even more special:
            </p>

            <ul className="list-disc pl-8 mb-6 space-y-2">
              <li><strong>Read Together:</strong> Take turns reading paragraphs or sentences</li>
              <li><strong>Ask Questions:</strong> "What would you have done?" or "How do you think the character felt?"</li>
              <li><strong>Act It Out:</strong> Use different voices for different characters</li>
              <li><strong>Discuss the Lesson:</strong> Talk about the moral of the story and how it applies to real life</li>
              <li><strong>Create a Collection:</strong> Print favorite stories to create a personalized storybook</li>
            </ul>

            <h3 className="text-2xl font-semibold text-purple-700 mb-4">Educational Benefits for Classroom Use</h3>
            
            <p className="mb-6">
              Teachers and homeschool parents are discovering that AI-generated stories can be powerful educational tools:
            </p>

            <ul className="list-disc pl-8 mb-6 space-y-2">
              <li><strong>Character Education:</strong> Stories that teach specific virtues and values</li>
              <li><strong>Reading Comprehension:</strong> Fresh content keeps students engaged</li>
              <li><strong>Creative Writing Inspiration:</strong> Students can analyze story structure and create their own</li>
              <li><strong>Vocabulary Building:</strong> Age-appropriate new words in context</li>
              <li><strong>Cultural Awareness:</strong> Stories can feature diverse characters and settings</li>
            </ul>

            <h3 className="text-2xl font-semibold text-purple-700 mb-4">Making Screen Time Meaningful</h3>
            
            <p className="mb-6">
              While we often worry about children spending too much time on screens, using technology to create and read stories together can be quality bonding time. The key is active engagement - you're not just consuming content, but creating something unique together.
            </p>

            <p className="mb-6">
              Consider printing the stories your child loves most. This bridges the digital and physical worlds, giving your child something tangible to treasure and share with friends and family.
            </p>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-6">
              <p className="text-lg font-medium text-yellow-800">
                💡 Pro Tip: Create a weekly ritual where your child helps generate a new story every Sunday, building anticipation for the week's bedtime reading.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-purple-800 mb-12">
            Frequently Asked Questions 🤔
          </h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white/80 rounded-xl p-6 border-2 border-purple-200">
                <h3 className="text-xl font-semibold mb-3 text-purple-800">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-6">🌙✨📖</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready for Magical Bedtime Stories?
          </h2>
          <p className="text-xl text-purple-100 mb-12 max-w-2xl mx-auto">
            Create safe, educational, and personalized stories that your kids will treasure forever.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#generator"
              className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-lg text-lg"
            >
              Generate Your Free Kids Story 🎉
            </a>
            <a
              href="/ai-free-story-generator"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-purple-600 transition-colors text-lg"
            >
              Adult Stories →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-800 text-white py-12 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="text-2xl">✨</span>
            <span className="font-bold text-xl">AI Story Generator for Kids</span>
          </div>
          <p className="text-purple-200 mb-8">
            Making bedtime magical with safe, educational AI stories.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="/" className="text-purple-200 hover:text-white transition-colors">Home</a>
            <a href="/ai-free-story-generator" className="text-purple-200 hover:text-white transition-colors">Adult Generator</a>
            <a href="/blog" className="text-purple-200 hover:text-white transition-colors">Blog</a>
            <a href="/#pricing" className="text-purple-200 hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="mt-8 pt-8 border-t border-purple-700 text-purple-300 text-sm">
            © 2025 AI Story Generator. Safe stories for happy kids.
          </div>
        </div>
      </footer>
    </div>
  );
}
