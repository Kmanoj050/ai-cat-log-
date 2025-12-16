import type { Tool } from "../types"

export function filterTools(
  tools: Tool[],
  {
    search,
    category,
    pricing,
    verified,
    sortBy,
  }: {
    search?: string
    category?: string
    pricing?: string
    verified?: boolean
    sortBy?: string
  },
): Tool[] {
  let filtered = [...tools]

  // Search filter
  if (search) {
    const searchLower = search.toLowerCase()
    filtered = filtered.filter(
      (tool) =>
        tool.name.toLowerCase().includes(searchLower) ||
        tool.description.toLowerCase().includes(searchLower) ||
        tool.category.toLowerCase().includes(searchLower),
    )
  }

  // Category filter
  if (category && category !== "all") {
    filtered = filtered.filter((tool) => tool.category === category)
  }

  // Pricing filter
  if (pricing && pricing !== "all") {
    filtered = filtered.filter((tool) => tool.pricing === pricing)
  }

  // Verified filter
  if (verified) {
    filtered = filtered.filter((tool) => tool.verified)
  }

  // Sorting
  switch (sortBy) {
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating)
      break
    case "reviews":
      filtered.sort((a, b) => b.reviewCount - a.reviewCount)
      break
    case "name":
      filtered.sort((a, b) => a.name.localeCompare(b.name))
      break
    case "featured":
      filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
      break
    default:
      // Default: featured first, then by rating
      filtered.sort((a, b) => {
        if (a.featured && !b.featured) return -1
        if (!a.featured && b.featured) return 1
        return b.rating - a.rating
      })
  }

  return filtered
}

export function getToolsByCategory(tools: Tool[], categorySlug: string): Tool[] {
  return tools.filter((tool) => tool.category.toLowerCase().replace(/\s+/g, "-") === categorySlug)
}

export function getToolsByPricing(tools: Tool[], pricing: string): Tool[] {
  return tools.filter((tool) => tool.pricing === pricing)
}

export function getFeaturedTools(tools: Tool[]): Tool[] {
  return tools.filter((tool) => tool.featured).slice(0, 6)
}

export function getTopRatedTools(tools: Tool[]): Tool[] {
  return [...tools].sort((a, b) => b.rating - a.rating).slice(0, 6)
}

export function getMostReviewedTools(tools: Tool[]): Tool[] {
  return [...tools].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 6)
}
