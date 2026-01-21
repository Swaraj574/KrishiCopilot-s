"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, IndianRupee, Tractor } from "lucide-react"

const equipment = [
  { id: 1, name: "John Deere Tractor 5050D", category: "Tractor", pricePerDay: 2500, sellPrice: 850000, location: "Indore, MP", owner: "Singh Farms", available: true, image: "tractor" },
  { id: 2, name: "Mahindra Harvester", category: "Harvester", pricePerDay: 4500, sellPrice: null, location: "Bhopal, MP", owner: "Patel Agro", available: true, image: "harvester" },
  { id: 3, name: "Rotavator 6ft", category: "Tillage", pricePerDay: 1200, sellPrice: 95000, location: "Ujjain, MP", owner: "Kumar Equipment", available: true, image: "rotavator" },
  { id: 4, name: "Sprayer Pump 16L", category: "Sprayer", pricePerDay: 300, sellPrice: 12000, location: "Indore, MP", owner: "Agri Tools", available: true, image: "sprayer" },
  { id: 5, name: "Seed Drill Machine", category: "Seeder", pricePerDay: 1800, sellPrice: 180000, location: "Dewas, MP", owner: "Modern Farms", available: false, image: "seeder" },
  { id: 6, name: "Thresher Machine", category: "Harvester", pricePerDay: 2000, sellPrice: 250000, location: "Ratlam, MP", owner: "Sharma Agro", available: true, image: "thresher" },
  { id: 7, name: "Cultivator 9 Tyne", category: "Tillage", pricePerDay: 800, sellPrice: 45000, location: "Indore, MP", owner: "Singh Farms", available: true, image: "cultivator" },
  { id: 8, name: "Mini Tractor 25HP", category: "Tractor", pricePerDay: 1500, sellPrice: 450000, location: "Bhopal, MP", owner: "Green Farms", available: true, image: "mini-tractor" },
]

const categories = ["All Categories", "Tractor", "Harvester", "Tillage", "Sprayer", "Seeder"]

export default function EquipmentPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories")

  const filteredEquipment = equipment.filter((item) => {
    return selectedCategory === "All Categories" || item.category === selectedCategory
  })

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 bg-muted/30 px-4 py-8">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Lease or Buy Farm Equipment</h1>
            <p className="text-muted-foreground">Find tractors, harvesters, and other farming equipment</p>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col gap-4 rounded-xl bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-56">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">{filteredEquipment.length} equipment found</p>
          </div>

          {/* Equipment Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredEquipment.map((item) => (
              <Card key={item.id} className="overflow-hidden transition-all hover:shadow-lg">
                {/* Image Placeholder */}
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5">
                  <Tractor className="h-20 w-20 text-primary/30" />
                </div>
                <CardContent className="p-4">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-foreground">{item.name}</h3>
                    <Badge variant={item.available ? "default" : "secondary"} className={item.available ? "bg-primary" : ""}>
                      {item.available ? "Available" : "Booked"}
                    </Badge>
                  </div>

                  <Badge variant="outline" className="mb-3">{item.category}</Badge>

                  <div className="mb-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <IndianRupee className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-foreground">₹{item.pricePerDay.toLocaleString()}/day</span>
                    </div>
                    {item.sellPrice && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>Buy: ₹{item.sellPrice.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{item.location}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Owner: {item.owner}</p>
                  </div>

                  <Button className="w-full" disabled={!item.available}>
                    {item.available ? "Request Lease" : "Not Available"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
