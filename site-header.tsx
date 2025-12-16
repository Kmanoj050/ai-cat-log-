import Link from "next/link"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl flex h-16 items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/tools"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Browse Tools
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Categories
            </Link>
            <Link
              href="/collections"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Collections
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/tools">
              <Search className="h-5 w-5" />
              <span className="sr-only">Search tools</span>
            </Link>
          </Button>
          <ThemeToggle />
          <Button asChild className="hidden md:inline-flex">
            <Link href="/tools">Explore Tools</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
