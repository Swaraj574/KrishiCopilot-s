"use client"

import { useState } from "react"
import { useSearchParams, Suspense } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Search, MapPin, Star, IndianRupee } from "lucide-react"

const workers = [
  { id: 1, name: "Ramesh Kumar", skill: "Harvesting", wage: 500, location: "Indore, MP", rating: 4.8, experience: "8 years" },
  { id: 2, name: "Suresh Patel", skill: "Planting", wage: 450, location: "Bhopal, MP", rating: 4.6, experience: "5 years" },
  { id: 3, name: "Mohan Singh", skill: "Irrigation", wage: 550, location: "Ujjain, MP", rating: 4.9, experience: "10 years" },
  { id: 4, name: "Dinesh Sharma", skill: "Tractor Operator", wage: 700, location: "Indore, MP", rating: 4.7, experience: "12 years" },
  { id: 5, name: "Rajesh Verma", skill: "Harvesting", wage: 480, location: "Dewas, MP", rating: 4.5, experience: "6 years" },
  { id: 6, name: "Vikram Yadav", skill: "Spraying", wage: 520, location: "Indore, MP", rating: 4.8, experience: "7 years" },
  { id: 7, name: "Anil Kushwaha", skill: "Planting", wage: 460, location: "Ratlam, MP", rating: 4.4, experience: "4 years" },
  { id: 8, name: "Sanjay Malviya", skill: "Irrigation", wage: 530, location: "Bhopal, MP", rating: 4.7, experience: "9 years" },
]

const locations = ["All Locations", "Indore, MP", "Bhopal, MP", "Ujjain, MP", "Dewas, MP", "Ratlam, MP"]
const skills = ["All Skills", "Harvesting", "Planting", "Irrigation", "Tractor Operator", "Spraying"]

const Loading = () => null;

export default function WorkersPage() {
  const searchParams = useSearchParams();
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get("location") || "All Locations")
  const [selectedSkill, setSelectedSkill] = useState(searchParams.get("skill") || "All Skills")
  const [searchQuery, setSearchQuery] = useState(searchParams.get("query") || "")

  const filteredWorkers = workers.filter((worker) => {
    const matchesLocation = selectedLocation === "All Locations" || worker.location === selectedLocation
    const matchesSkill = selectedSkill === "All Skills" || worker.skill === selectedSkill
    const matchesSearch = worker.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesLocation && matchesSkill && matchesSearch
  })

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 bg-muted/30 px-4 py-8">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Hire Farm Workers</h1>
            <p className="text-muted-foreground">Find skilled laborers for your farm</p>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col gap-4 rounded-xl bg-card p-4 shadow-sm sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedSkill} onValueChange={setSelectedSkill}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Skill" />
              </SelectTrigger>
              <SelectContent>
                {skills.map((skill) => (
                  <SelectItem key={skill} value={skill}>{skill}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Workers Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredWorkers.map((worker) => (
              <Card key={worker.id} className="overflow-hidden transition-all hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex items-center gap-4">
                    <Avatar className="h-16 w-16 bg-primary/10">
                      <AvatarFallback className="bg-primary/10 text-lg font-semibold text-primary">
                        {worker.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">{worker.name}</h3>
                      <Badge variant="secondary" className="mt-1">{worker.skill}</Badge>
                    </div>
                  </div>

                  <div className="mb-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <IndianRupee className="h-4 w-4" />
                      <span className="font-medium text-foreground">₹{worker.wage}/day</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{worker.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span>{worker.rating}</span>
                      <span className="text-muted-foreground">• {worker.experience}</span>
                    </div>
                  </div>

                  <Button className="w-full">Hire Now</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredWorkers.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No workers found matching your criteria</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export { Loading };
