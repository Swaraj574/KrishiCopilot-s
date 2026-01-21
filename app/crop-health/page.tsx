"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, RefreshCw, Droplets, Sun, Wind, ThermometerSun, AlertTriangle, CheckCircle } from "lucide-react"
import { useState } from "react"

const fields = [
  { id: 1, name: "Field A - North", crop: "Wheat", size: "5 acres", status: "Good", statusColor: "bg-primary", ndvi: 0.78, moisture: 42, lastScan: "2 hours ago" },
  { id: 2, name: "Field B - South", crop: "Wheat", size: "3 acres", status: "Stressed", statusColor: "bg-destructive", ndvi: 0.45, moisture: 18, lastScan: "2 hours ago" },
  { id: 3, name: "Field C - East", crop: "Soybean", size: "4 acres", status: "Good", statusColor: "bg-primary", ndvi: 0.82, moisture: 38, lastScan: "2 hours ago" },
  { id: 4, name: "Field D - West", crop: "Cotton", size: "6 acres", status: "Moderate", statusColor: "bg-accent", ndvi: 0.62, moisture: 28, lastScan: "2 hours ago" },
]

const weatherData = {
  temperature: 28,
  humidity: 65,
  windSpeed: 12,
  uvIndex: 6,
  condition: "Partly Cloudy",
}

export default function CropHealthPage() {
  const [selectedField, setSelectedField] = useState(fields[0])
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 2000)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 bg-muted/30 px-4 py-8">
        <div className="container mx-auto">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Crop Health Monitoring</h1>
              <p className="text-muted-foreground">Satellite-based field health analysis</p>
            </div>
            <Button onClick={handleRefresh} disabled={isRefreshing} className="gap-2">
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh Satellite Scan
            </Button>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Map Placeholder */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Field Location - {selectedField.name}
                </CardTitle>
                <CardDescription>Satellite imagery and NDVI analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-primary/20 via-primary/10 to-accent/20">
                  {/* Map Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="mb-4 flex justify-center gap-2">
                        <div className="h-24 w-24 rounded-lg bg-primary/30" />
                        <div className="h-24 w-24 rounded-lg bg-primary/50" />
                      </div>
                      <div className="flex justify-center gap-2">
                        <div className="h-24 w-24 rounded-lg bg-destructive/30" />
                        <div className="h-24 w-24 rounded-lg bg-accent/40" />
                      </div>
                      <p className="mt-4 text-sm text-muted-foreground">Satellite Field View</p>
                    </div>
                  </div>

                  {/* NDVI Legend */}
                  <div className="absolute bottom-4 left-4 rounded-lg bg-card/90 p-3 backdrop-blur-sm">
                    <p className="mb-2 text-xs font-medium text-foreground">NDVI Health Index</p>
                    <div className="flex gap-1">
                      <div className="h-4 w-8 rounded bg-destructive" />
                      <div className="h-4 w-8 rounded bg-accent" />
                      <div className="h-4 w-8 rounded bg-primary/70" />
                      <div className="h-4 w-8 rounded bg-primary" />
                    </div>
                    <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                      <span>Poor</span>
                      <span>Good</span>
                    </div>
                  </div>
                </div>

                {/* Field Selector */}
                <div className="mt-4">
                  <Select value={selectedField.id.toString()} onValueChange={(val) => setSelectedField(fields.find(f => f.id.toString() === val) || fields[0])}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Field" />
                    </SelectTrigger>
                    <SelectContent>
                      {fields.map((field) => (
                        <SelectItem key={field.id} value={field.id.toString()}>
                          {field.name} - {field.crop} ({field.size})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Status Cards */}
            <div className="space-y-4">
              {/* Health Status */}
              <Card className={selectedField.status === "Stressed" ? "border-destructive/30" : selectedField.status === "Moderate" ? "border-accent/30" : "border-primary/30"}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center justify-between text-lg">
                    Crop Health Status
                    <Badge className={selectedField.statusColor + " text-white"}>
                      {selectedField.status}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">NDVI Index</span>
                      <span className="font-semibold text-foreground">{selectedField.ndvi}</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${selectedField.ndvi > 0.7 ? "bg-primary" : selectedField.ndvi > 0.5 ? "bg-accent" : "bg-destructive"}`}
                        style={{ width: `${selectedField.ndvi * 100}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedField.status === "Good" ? (
                        <CheckCircle className="h-4 w-4 text-primary" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                      )}
                      <span className="text-sm text-muted-foreground">
                        {selectedField.status === "Good" 
                          ? "Crop is healthy and growing well" 
                          : selectedField.status === "Stressed"
                          ? "Immediate attention required - possible water stress"
                          : "Monitor closely - some stress indicators detected"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Last scan: {selectedField.lastScan}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Soil Moisture */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Droplets className="h-5 w-5 text-primary" />
                    Soil Moisture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end gap-2">
                    <span className="text-3xl font-bold text-foreground">{selectedField.moisture}%</span>
                    <span className="mb-1 text-sm text-muted-foreground">
                      {selectedField.moisture > 35 ? "Adequate" : selectedField.moisture > 20 ? "Low" : "Critical"}
                    </span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-muted">
                    <div
                      className={`h-full rounded-full ${selectedField.moisture > 35 ? "bg-primary" : selectedField.moisture > 20 ? "bg-accent" : "bg-destructive"}`}
                      style={{ width: `${selectedField.moisture}%` }}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Weather */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Sun className="h-5 w-5 text-accent" />
                    Current Weather
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <ThermometerSun className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Temp</p>
                        <p className="font-semibold text-foreground">{weatherData.temperature}°C</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Humidity</p>
                        <p className="font-semibold text-foreground">{weatherData.humidity}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Wind className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Wind</p>
                        <p className="font-semibold text-foreground">{weatherData.windSpeed} km/h</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">UV Index</p>
                        <p className="font-semibold text-foreground">{weatherData.uvIndex}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* All Fields Overview */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>All Fields Overview</CardTitle>
              <CardDescription>Quick health status of all your monitored fields</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {fields.map((field) => (
                  <div
                    key={field.id}
                    className={`cursor-pointer rounded-lg border p-4 transition-all hover:shadow-md ${selectedField.id === field.id ? "border-primary bg-primary/5" : "border-border"}`}
                    onClick={() => setSelectedField(field)}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="font-medium text-foreground">{field.name}</h4>
                      <Badge className={field.statusColor + " text-white text-xs"}>{field.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{field.crop} • {field.size}</p>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">NDVI: {field.ndvi}</span>
                      <span className="text-muted-foreground">Moisture: {field.moisture}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
