import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AdvisoryChat } from "@/components/advisory/advisory-chat"
import { AdvisoryCards } from "@/components/advisory/advisory-cards"

export default function AdvisoryPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 bg-muted/30 px-4 py-8">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Farmer Advisory Dashboard</h1>
            <p className="text-muted-foreground">Get personalized AI-powered farming recommendations</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <AdvisoryChat />
            <AdvisoryCards />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
