import Link from "next/link"
import { ArrowRight, Sparkles, TrendingUp, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ToolCard } from "@/components/tool-card"
import { tools } from "@/lib/data/tools"
import { categories } from "@/lib/data/categories"
import { getFeaturedTools } from "@/lib/utils/filters"

export default function HomePage() {
  const featuredTools = getFeaturedTools(tools)

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-background to-muted/20 py-20 md:py-32">
          <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-balance">Discover 20+ AI-powered tools</span>
              </div>

              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                Find the Perfect AI Tool for Your Needs
              </h1>

              <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground leading-relaxed">
                Explore our curated collection of AI-powered tools for writing, design, development, and more. Save time
                and boost productivity with the right AI solutions.
              </p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href="/tools">
                    Explore All Tools
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                  <Link href="/categories">Browse Categories</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-b border-border py-12">
          <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{tools.length}+</div>
                  <div className="text-sm text-muted-foreground">AI Tools</div>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{categories.length}</div>
                  <div className="text-sm text-muted-foreground">Categories</div>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Shield className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{tools.filter((t) => t.verified).length}</div>
                  <div className="text-sm text-muted-foreground">Verified Tools</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Tools */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="mb-12 text-center space-y-4">
              <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">Featured AI Tools</h2>
              <p className="mx-auto max-w-2xl text-pretty text-muted-foreground leading-relaxed">
                Hand-picked selection of the most popular and powerful AI tools trusted by thousands of users.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredTools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button asChild size="lg" variant="outline">
                <Link href="/tools">
                  View All Tools
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="border-t border-border bg-muted/20 py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="mb-12 text-center space-y-4">
              <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">Browse by Category</h2>
              <p className="mx-auto max-w-2xl text-pretty text-muted-foreground leading-relaxed">
                Explore AI tools organized by use case and functionality.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="space-y-3">
                    <div className="text-4xl">{category.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{category.description}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{category.count} tools</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t border-border py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center space-y-6">
              <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
                Ready to Boost Your Productivity?
              </h2>
              <p className="text-pretty text-lg text-muted-foreground leading-relaxed">
                Start exploring AI tools today and discover how they can transform your workflow.
              </p>
              <Button asChild size="lg">
                <Link href="/tools">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
