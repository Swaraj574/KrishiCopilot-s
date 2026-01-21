import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wheat, Cloud, Droplets, Bug, IndianRupee } from "lucide-react"

const advisoryData = [
  {
    icon: Wheat,
    title: "Crop Status",
    cropName: "Wheat (Rabi)",
    stage: "Flowering Stage",
    health: "Good",
    healthColor: "bg-primary text-primary-foreground",
    details: "Day 75 of 120",
  },
  {
    icon: Cloud,
    title: "Weather Update",
    temperature: "28°C",
    condition: "Partly Cloudy",
    humidity: "65%",
    forecast: "Light rain expected in 2 days",
    badgeText: "Favorable",
    badgeColor: "bg-primary/10 text-primary",
  },
  {
    icon: Droplets,
    title: "Irrigation",
    status: "Recommended",
    statusColor: "bg-accent text-accent-foreground",
    nextIrrigation: "Tomorrow Morning",
    waterRequired: "40mm",
    soilMoisture: "Adequate (35%)",
  },
  {
    icon: Bug,
    title: "Pest Alert",
    status: "Low Risk",
    statusColor: "bg-primary/10 text-primary",
    threat: "Aphid activity detected",
    recommendation: "Monitor closely, spray if population increases",
    lastChecked: "2 hours ago",
  },
  {
    icon: IndianRupee,
    title: "Mandi Price",
    currentPrice: "2,150/quintal",
    trend: "+5.2%",
    trendUp: true,
    market: "Indore Mandi",
    suggestion: "Good time to sell",
    suggestionColor: "bg-primary text-primary-foreground",
  },
]

export function AdvisoryCards() {
  return (
    <div className="space-y-4">
      {/* Crop Status */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Wheat className="h-4 w-4 text-primary" />
            </div>
            Crop Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">Wheat (Rabi)</p>
              <p className="text-sm text-muted-foreground">Flowering Stage - Day 75 of 120</p>
            </div>
            <Badge className="bg-primary text-primary-foreground">Good</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Weather */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <Cloud className="h-4 w-4 text-accent" />
            </div>
            Weather Update
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-foreground">28°C</p>
              <p className="text-sm text-muted-foreground">Partly Cloudy • Humidity 65%</p>
              <p className="mt-1 text-sm text-primary">Light rain expected in 2 days</p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">Favorable</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Irrigation */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Droplets className="h-4 w-4 text-primary" />
            </div>
            Irrigation Suggestion
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">Next: Tomorrow Morning</p>
              <p className="text-sm text-muted-foreground">Water Required: 40mm</p>
              <p className="text-sm text-muted-foreground">Soil Moisture: Adequate (35%)</p>
            </div>
            <Badge className="bg-accent text-accent-foreground">Recommended</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Pest Alert */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10">
              <Bug className="h-4 w-4 text-destructive" />
            </div>
            Pest Alert
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">Aphid Activity Detected</p>
              <p className="text-sm text-muted-foreground">Monitor closely, spray if population increases</p>
              <p className="text-xs text-muted-foreground">Last checked: 2 hours ago</p>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary">Low Risk</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Mandi Price */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <IndianRupee className="h-4 w-4 text-accent" />
            </div>
            Mandi Price Suggestion
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xl font-bold text-foreground">₹2,150/quintal</p>
                <span className="text-sm font-medium text-primary">+5.2%</span>
              </div>
              <p className="text-sm text-muted-foreground">Indore Mandi</p>
            </div>
            <Badge className="bg-primary text-primary-foreground">Good to Sell</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
