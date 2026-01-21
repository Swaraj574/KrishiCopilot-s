import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Wrench, Map, ShoppingBag } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    href: "/marketplace/workers",
    icon: Users,
    title: "Hire Farm Workers",
    description: "Find skilled laborers for harvesting, planting, and other farm work",
    count: "1,234 workers available",
  },
  {
    href: "/marketplace/equipment",
    icon: Wrench,
    title: "Equipment Leasing",
    description: "Rent tractors, harvesters, and other farm equipment",
    count: "567 equipment listed",
  },
  {
    href: "/marketplace/land",
    icon: Map,
    title: "Land Leasing",
    description: "Find or list agricultural land for lease or profit sharing",
    count: "89 plots available",
  },
  {
    href: "/marketplace/store",
    icon: ShoppingBag,
    title: "Agri Store",
    description: "Buy seeds, fertilizers, pesticides, and farming tools",
    count: "2,500+ products",
  },
]

export default function MarketplacePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 bg-muted/30 px-4 py-8">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Marketplace</h1>
            <p className="text-muted-foreground">Find everything you need for your farm</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link key={category.href} href={category.href}>
                <Card className="group h-full transition-all hover:shadow-lg hover:shadow-primary/5">
                  <CardHeader>
                    <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                      <category.icon className="h-7 w-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <CardDescription className="text-pretty">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium text-primary">{category.count}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
