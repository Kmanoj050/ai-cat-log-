import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-md text-center space-y-6">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold">Tool Not Found</h1>
              <p className="text-muted-foreground">The AI tool you're looking for doesn't exist or has been removed.</p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Button asChild>
                <Link href="/tools">Browse All Tools</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/">Go Home</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
