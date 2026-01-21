import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Users, Wrench, ShoppingBag, Map } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "AI Advisory",
    description: "Get personalized farming advice powered by AI. Weather updates, pest alerts, and crop recommendations.",
  },
  {
    icon: Users,
    title: "Hire Labor",
    description: "Find skilled farm workers in your area. Verified profiles with ratings and daily wage information.",
  },
  {
    icon: Wrench,
    title: "Lease Equipment",
    description: "Rent tractors, harvesters, and other farm equipment at affordable rates from nearby owners.",
  },
  {
    icon: ShoppingBag,
    title: "Buy Supplies",
    description: "Shop for seeds, fertilizers, pesticides, and farming tools from trusted sellers.",
  },
  {
    icon: Map,
    title: "Land Leasing",
    description: "List or find agricultural land for lease. Fixed rent or profit-sharing options available.",
  },
]

export function FeaturesSection() {
  return (
    <section className="bg-background px-4 py-20">
      <div className="container mx-auto">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything You Need for Modern Farming
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground">
            KrishiCopilots brings together all agricultural services in one platform, making farming smarter and more profitable.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((feature) => (
            <Card key={feature.title} className="group transition-all hover:shadow-lg hover:shadow-primary/5">
              <CardHeader className="pb-3">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-pretty">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
