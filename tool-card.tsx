import Link from "next/link"
import { ExternalLink, Star, CheckCircle2 } from "lucide-react"
import type { Tool } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ToolCardProps {
  tool: Tool
}

export function ToolCard({ tool }: ToolCardProps) {
  const pricingColors = {
    Free: "bg-green-500/10 text-green-700 dark:text-green-400",
    Premium: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    Paid: "bg-orange-500/10 text-orange-700 dark:text-orange-400",
    Enterprise: "bg-purple-500/10 text-purple-700 dark:text-purple-400",
  }

  return (
    <Card className="group relative overflow-hidden hover:border-primary/50 transition-all duration-300">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted font-semibold text-sm">
              {tool.logo || tool.name.substring(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg leading-tight line-clamp-1">{tool.name}</CardTitle>
              {tool.verified && (
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle2 className="h-3 w-3 text-blue-500" />
                  <span className="text-xs text-muted-foreground">Verified</span>
                </div>
              )}
            </div>
          </div>
          <Badge className={pricingColors[tool.pricing]} variant="secondary">
            {tool.pricing}
          </Badge>
        </div>

        <CardDescription className="line-clamp-2 leading-relaxed">{tool.description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
            <span className="font-medium">{tool.rating}</span>
            <span className="text-muted-foreground">({tool.reviewCount.toLocaleString()})</span>
          </div>
          <span className="text-xs text-muted-foreground">{tool.category}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button asChild className="flex-1" size="sm">
            <Link href={`/tools/${tool.slug}`}>View Details</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={tool.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
