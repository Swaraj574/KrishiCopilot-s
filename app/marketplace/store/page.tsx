"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ShoppingCart, Star, Search, Package } from "lucide-react"
import Loading from "./loading"

const products = [
  { id: 1, name: "Wheat Seeds (HD-2967)", category: "Seeds", price: 2800, unit: "per 40kg", rating: 4.8, reviews: 156, inStock: true },
  { id: 2, name: "DAP Fertilizer", category: "Fertilizers", price: 1350, unit: "per 50kg", rating: 4.6, reviews: 234, inStock: true },
  { id: 3, name: "Urea Fertilizer", category: "Fertilizers", price: 266, unit: "per 45kg", rating: 4.5, reviews: 312, inStock: true },
  { id: 4, name: "Imidacloprid Pesticide", category: "Pesticides", price: 450, unit: "per liter", rating: 4.7, reviews: 89, inStock: true },
  { id: 5, name: "Soybean Seeds", category: "Seeds", price: 4500, unit: "per 30kg", rating: 4.9, reviews: 178, inStock: false },
  { id: 6, name: "NPK 10-26-26", category: "Fertilizers", price: 1450, unit: "per 50kg", rating: 4.6, reviews: 145, inStock: true },
  { id: 7, name: "Garden Spade", category: "Tools", price: 350, unit: "each", rating: 4.4, reviews: 67, inStock: true },
  { id: 8, name: "Irrigation Pipe (100m)", category: "Tools", price: 2200, unit: "per roll", rating: 4.5, reviews: 98, inStock: true },
  { id: 9, name: "Fungicide Spray", category: "Pesticides", price: 380, unit: "per 500ml", rating: 4.3, reviews: 56, inStock: true },
  { id: 10, name: "Rice Seeds (Pusa Basmati)", category: "Seeds", price: 3200, unit: "per 25kg", rating: 4.8, reviews: 201, inStock: true },
  { id: 11, name: "Vermicompost", category: "Fertilizers", price: 800, unit: "per 50kg", rating: 4.7, reviews: 134, inStock: true },
  { id: 12, name: "Hand Weeder", category: "Tools", price: 280, unit: "each", rating: 4.2, reviews: 45, inStock: true },
]

const categories = ["All Products", "Seeds", "Fertilizers", "Pesticides", "Tools"]

export default function StorePage() {
  const searchParams = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "All Products")
  const [searchQuery, setSearchQuery] = useState(searchParams.get("query") || "")
  const [cartCount, setCartCount] = useState(0)

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "All Products" || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const addToCart = () => {
    setCartCount(prev => prev + 1)
  }

  return (
    <Suspense fallback={<Loading />}>
      <div className="flex min-h-screen flex-col">
        <Navigation />
        <main className="flex-1 bg-muted/30 px-4 py-8">
          <div className="container mx-auto">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Agri Store</h1>
                <p className="text-muted-foreground">Seeds, fertilizers, pesticides, and tools</p>
              </div>
              <Button variant="outline" className="gap-2 bg-transparent">
                <ShoppingCart className="h-4 w-4" />
                Cart
                {cartCount > 0 && (
                  <Badge className="ml-1 bg-primary">{cartCount}</Badge>
                )}
              </Button>
            </div>

            {/* Filters */}
            <div className="mb-6 flex flex-col gap-4 rounded-xl bg-card p-4 shadow-sm sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden transition-all hover:shadow-lg">
                  {/* Image Placeholder */}
                  <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                    <Package className="h-16 w-16 text-primary/30" />
                  </div>
                  <CardContent className="p-4">
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <Badge variant="secondary" className="text-xs">{product.category}</Badge>
                      {!product.inStock && (
                        <Badge variant="destructive" className="text-xs">Out of Stock</Badge>
                      )}
                    </div>

                    <h3 className="mb-2 font-semibold text-foreground line-clamp-2">{product.name}</h3>

                    <div className="mb-3 flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                    </div>

                    <div className="mb-4">
                      <p className="text-xl font-bold text-foreground">₹{product.price.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">{product.unit}</p>
                    </div>

                    <Button 
                      className="w-full gap-2" 
                      disabled={!product.inStock}
                      onClick={addToCart}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      {product.inStock ? "Add to Cart" : "Out of Stock"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No products found matching your criteria</p>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </Suspense>
  )
}
