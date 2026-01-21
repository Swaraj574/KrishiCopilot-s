"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, IndianRupee, Calendar, Lightbulb } from "lucide-react"
import { useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"

const priceData = [
  { date: "Jan 1", price: 2050, predicted: null },
  { date: "Jan 8", price: 2100, predicted: null },
  { date: "Jan 15", price: 2080, predicted: null },
  { date: "Jan 22", price: 2150, predicted: null },
  { date: "Jan 29", price: 2200, predicted: null },
  { date: "Feb 5", price: 2180, predicted: null },
  { date: "Feb 12", price: 2250, predicted: null },
  { date: "Feb 19", price: null, predicted: 2320 },
  { date: "Feb 26", price: null, predicted: 2380 },
  { date: "Mar 5", price: null, predicted: 2350 },
]

const crops = ["Wheat", "Rice", "Soybean", "Cotton", "Maize"]
const mandis = ["Indore Mandi", "Bhopal Mandi", "Ujjain Mandi", "Delhi Mandi"]

const marketPrices = [
  { mandi: "Indore Mandi", currentPrice: 2250, change: 5.2, trend: "up" },
  { mandi: "Bhopal Mandi", currentPrice: 2180, change: 3.8, trend: "up" },
  { mandi: "Ujjain Mandi", currentPrice: 2220, change: -1.2, trend: "down" },
  { mandi: "Delhi Mandi", currentPrice: 2350, change: 6.5, trend: "up" },
]

export default function PredictionsPage() {
  const [selectedCrop, setSelectedCrop] = useState("Wheat")
  const [selectedMandi, setSelectedMandi] = useState("Indore Mandi")

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main className="flex-1 bg-muted/30 px-4 py-8">
        <div className="container mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Mandi Price Prediction</h1>
            <p className="text-muted-foreground">AI-powered crop price forecasts and market insights</p>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col gap-4 rounded-xl bg-card p-4 shadow-sm sm:flex-row">
            <Select value={selectedCrop} onValueChange={setSelectedCrop}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select Crop" />
              </SelectTrigger>
              <SelectContent>
                {crops.map((crop) => (
                  <SelectItem key={crop} value={crop}>{crop}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedMandi} onValueChange={setSelectedMandi}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Select Mandi" />
              </SelectTrigger>
              <SelectContent>
                {mandis.map((mandi) => (
                  <SelectItem key={mandi} value={mandi}>{mandi}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Chart */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  {selectedCrop} Price Trend - {selectedMandi}
                </CardTitle>
                <CardDescription>Historical prices and AI predictions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={priceData}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="oklch(0.5 0.15 145)" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="oklch(0.5 0.15 145)" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="oklch(0.55 0.12 85)" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="oklch(0.55 0.12 85)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                      <XAxis dataKey="date" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "oklch(1 0 0)",
                          border: "1px solid oklch(0.9 0.02 120)",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke="oklch(0.5 0.15 145)"
                        strokeWidth={2}
                        fill="url(#colorPrice)"
                        name="Actual Price"
                      />
                      <Area
                        type="monotone"
                        dataKey="predicted"
                        stroke="oklch(0.55 0.12 85)"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        fill="url(#colorPredicted)"
                        name="Predicted"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex gap-4">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">Actual Price</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-accent" />
                    <span className="text-sm text-muted-foreground">Predicted Price</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Prediction Card */}
            <div className="space-y-6">
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Calendar className="h-5 w-5 text-primary" />
                    Price Prediction
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground">Predicted Price Next Week</p>
                    <p className="text-3xl font-bold text-foreground">₹2,380 <span className="text-base font-normal text-muted-foreground">/ quintal</span></p>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <span className="font-medium text-primary">+5.8% expected increase</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Lightbulb className="h-5 w-5 text-accent" />
                    Recommendation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge className="mb-3 bg-accent text-accent-foreground">Hold Crop</Badge>
                  <p className="text-sm text-foreground">
                    <strong>Hold your {selectedCrop} for 3 more days</strong> for higher profit. 
                    Prices expected to peak around Feb 26.
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Based on market trends, weather patterns, and demand forecasts.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Market Prices Table */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Current Market Prices - {selectedCrop}</CardTitle>
              <CardDescription>Compare prices across different mandis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {marketPrices.map((market) => (
                  <div key={market.mandi} className="rounded-lg border border-border p-4">
                    <p className="text-sm font-medium text-muted-foreground">{market.mandi}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="text-xl font-bold text-foreground">₹{market.currentPrice}</p>
                      <div className={`flex items-center gap-1 text-sm font-medium ${market.trend === "up" ? "text-primary" : "text-destructive"}`}>
                        {market.trend === "up" ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingDown className="h-4 w-4" />
                        )}
                        {market.change > 0 ? "+" : ""}{market.change}%
                      </div>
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
