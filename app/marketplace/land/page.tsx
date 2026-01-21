"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { MapPin, Droplets, Trees, Plus } from "lucide-react"

const lands = [
  { id: 1, size: "5 Acres", location: "Mhow, Indore", soilType: "Black Cotton", water: "Borewell", leaseType: "Fixed Rent", rent: "₹50,000/year", profitShare: null },
  { id: 2, size: "8 Acres", location: "Sanwer, Indore", soilType: "Alluvial", water: "Canal", leaseType: "Profit Share", rent: null, profitShare: "40-60 Split" },
  { id: 3, size: "3 Acres", location: "Sehore, MP", soilType: "Red Soil", water: "Well", leaseType: "Fixed Rent", rent: "₹30,000/year", profitShare: null },
  { id: 4, size: "12 Acres", location: "Dewas, MP", soilType: "Black Cotton", water: "River nearby", leaseType: "Profit Share", rent: null, profitShare: "50-50 Split" },
  { id: 5, size: "6 Acres", location: "Ujjain, MP", soilType: "Alluvial", water: "Borewell + Canal", leaseType: "Fixed Rent", rent: "₹75,000/year", profitShare: null },
  { id: 6, size: "10 Acres", location: "Ratlam, MP", soilType: "Black Cotton", water: "Borewell", leaseType: "Profit Share", rent: null, profitShare: "45-55 Split" },
]

const leaseTypes = ["All Types", "Fixed Rent", "Profit Share"]

export default function LandPage() {
  const [selectedType, setSelectedType] = useState("All Types")

  const filteredLands = lands.filter((land) => {
    return selectedType === "All Types" || land.leaseType === selectedType
  })

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 bg-muted/30 px-4 py-8">
        <div className="container mx-auto">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Land Leasing & Profit Sharing</h1>
              <p className="text-muted-foreground">Find agricultural land or list your own</p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              List Your Land
            </Button>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col gap-4 rounded-xl bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full sm:w-56">
                <SelectValue placeholder="Lease Type" />
              </SelectTrigger>
              <SelectContent>
                {leaseTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">{filteredLands.length} plots available</p>
          </div>

          {/* Land Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLands.map((land) => (
              <Card key={land.id} className="overflow-hidden transition-all hover:shadow-lg">
                {/* Map Placeholder */}
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <div className="flex flex-col items-center gap-2 text-primary/50">
                    <MapPin className="h-12 w-12" />
                    <span className="text-sm font-medium">View on Map</span>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="mb-3 flex items-start justify-between">
                    <h3 className="text-xl font-bold text-foreground">{land.size}</h3>
                    <Badge className={land.leaseType === "Fixed Rent" ? "bg-primary" : "bg-accent"}>
                      {land.leaseType}
                    </Badge>
                  </div>

                  <div className="mb-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{land.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Trees className="h-4 w-4" />
                      <span>Soil: {land.soilType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Droplets className="h-4 w-4" />
                      <span>Water: {land.water}</span>
                    </div>
                  </div>

                  <div className="mb-4 rounded-lg bg-muted/50 p-3">
                    {land.rent ? (
                      <p className="text-lg font-semibold text-foreground">{land.rent}</p>
                    ) : (
                      <p className="text-lg font-semibold text-foreground">{land.profitShare}</p>
                    )}
                    <p className="text-xs text-muted-foreground">
                      {land.rent ? "Annual fixed rent" : "Profit sharing arrangement"}
                    </p>
                  </div>

                  <Button className="w-full">Apply</Button>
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
