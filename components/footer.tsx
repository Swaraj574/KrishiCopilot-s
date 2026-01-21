import Link from "next/link"
import { Leaf } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-4 py-12">
      <div className="container mx-auto">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Leaf className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">KrishiCopilots</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              AI-powered platform for modern farming. Empowering farmers with technology.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Services</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/advisory" className="hover:text-primary">AI Advisory</Link></li>
              <li><Link href="/marketplace/workers" className="hover:text-primary">Hire Workers</Link></li>
              <li><Link href="/marketplace/equipment" className="hover:text-primary">Equipment Leasing</Link></li>
              <li><Link href="/marketplace/land" className="hover:text-primary">Land Leasing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Resources</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/predictions" className="hover:text-primary">Price Predictions</Link></li>
              <li><Link href="/crop-health" className="hover:text-primary">Crop Health</Link></li>
              <li><Link href="/marketplace/store" className="hover:text-primary">Agri Store</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-foreground">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>support@krishicopilots.com</li>
              <li>+91 1800-123-4567</li>
              <li>Help Center</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} KrishiCopilots. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
