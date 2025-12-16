export interface Tool {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  category: string
  subcategory?: string
  pricing: "Free" | "Premium" | "Paid" | "Enterprise"
  url: string
  logo?: string
  features: string[]
  useCases: string[]
  verified: boolean
  rating: number
  reviewCount: number
  featured: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  count: number
}
