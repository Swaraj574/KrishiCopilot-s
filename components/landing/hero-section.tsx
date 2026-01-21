import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Smartphone, Sun, CloudRain, Leaf } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent px-4 py-20 lg:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute left-10 top-10 h-32 w-32 rounded-full bg-primary-foreground" />
        <div className="absolute bottom-20 right-20 h-48 w-48 rounded-full bg-primary-foreground" />
        <div className="absolute left-1/3 top-1/2 h-24 w-24 rounded-full bg-primary-foreground" />
      </div>

      <div className="container relative mx-auto">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-foreground/20 px-4 py-2 text-sm font-medium text-primary-foreground">
              <Leaf className="h-4 w-4" />
              AI-Powered Agriculture
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              AI Copilot for Smart Farming
            </h1>
            <p className="mb-8 text-pretty text-lg text-primary-foreground/90 md:text-xl">
              Personalized farming guidance, rural services, and agricultural marketplace — all in one platform.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <Button size="lg" variant="secondary" className="gap-2" asChild>
                <Link href="/advisory">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Play className="h-4 w-4" />
                View Demo
              </Button>
            </div>
          </div>

          {/* Illustration */}
          <div className="relative mx-auto max-w-md lg:mx-0">
            <div className="relative aspect-square rounded-3xl bg-primary-foreground/10 p-8 backdrop-blur-sm">
              {/* Phone Mockup */}
              <div className="relative mx-auto h-full max-h-80 w-44 rounded-3xl border-4 border-primary-foreground/30 bg-card shadow-2xl">
                <div className="absolute left-1/2 top-2 h-1 w-12 -translate-x-1/2 rounded-full bg-primary-foreground/30" />
                <div className="flex h-full flex-col items-center justify-center gap-4 p-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                    <Leaf className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-medium text-foreground">KrishiCopilots</p>
                    <p className="text-xs text-muted-foreground">Smart Farming</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
                      <Sun className="h-4 w-4 text-accent" />
                    </div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                      <CloudRain className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -left-4 top-1/4 rounded-xl bg-card p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <Smartphone className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground">AI Advisory</p>
                    <p className="text-xs text-muted-foreground">24/7 Support</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 rounded-xl bg-card p-3 shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
                    <Sun className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-foreground">Weather</p>
                    <p className="text-xs text-muted-foreground">28°C Sunny</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
