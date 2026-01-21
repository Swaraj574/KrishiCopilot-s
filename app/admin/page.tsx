"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import {
  Leaf,
  Users,
  Wrench,
  Map,
  ShoppingCart,
  MessageSquare,
  LayoutDashboard,
  Search,
  MoreHorizontal,
  TrendingUp,
  IndianRupee,
  ChevronLeft,
  Menu,
} from "lucide-react"
import { useSearchParams } from "next/navigation"
import Loading from "./loading"

const sidebarItems = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "farmers", icon: Users, label: "Farmers" },
  { id: "workers", icon: Users, label: "Workers" },
  { id: "equipment", icon: Wrench, label: "Equipment" },
  { id: "land", icon: Map, label: "Land Listings" },
  { id: "orders", icon: ShoppingCart, label: "Orders" },
  { id: "advisory", icon: MessageSquare, label: "Advisory Logs" },
]

const stats = [
  { label: "Total Farmers", value: "12,458", change: "+12%", icon: Users },
  { label: "Active Workers", value: "3,245", change: "+8%", icon: Users },
  { label: "Equipment Listed", value: "567", change: "+15%", icon: Wrench },
  { label: "Revenue", value: "₹24.5L", change: "+22%", icon: IndianRupee },
]

const recentFarmers = [
  { id: 1, name: "Ramesh Patel", location: "Indore, MP", crops: "Wheat, Soybean", joined: "2 hours ago", status: "Active" },
  { id: 2, name: "Suresh Kumar", location: "Bhopal, MP", crops: "Cotton", joined: "5 hours ago", status: "Active" },
  { id: 3, name: "Mohan Singh", location: "Ujjain, MP", crops: "Wheat", joined: "1 day ago", status: "Pending" },
  { id: 4, name: "Dinesh Sharma", location: "Dewas, MP", crops: "Rice, Wheat", joined: "2 days ago", status: "Active" },
  { id: 5, name: "Vikram Yadav", location: "Ratlam, MP", crops: "Soybean", joined: "3 days ago", status: "Active" },
  { id: 6, name: "Anil Verma", location: "Indore, MP", crops: "Cotton, Wheat", joined: "4 days ago", status: "Inactive" },
]

const recentOrders = [
  { id: "ORD-001", customer: "Ramesh Patel", product: "DAP Fertilizer", amount: "₹2,700", status: "Delivered" },
  { id: "ORD-002", customer: "Suresh Kumar", product: "Wheat Seeds", amount: "₹5,600", status: "Shipped" },
  { id: "ORD-003", customer: "Mohan Singh", product: "Pesticide Spray", amount: "₹450", status: "Processing" },
  { id: "ORD-004", customer: "Dinesh Sharma", product: "Irrigation Pipe", amount: "₹2,200", status: "Delivered" },
  { id: "ORD-005", customer: "Vikram Yadav", product: "Urea Fertilizer", amount: "₹532", status: "Shipped" },
]

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const searchParams = useSearchParams()

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300 lg:static",
        sidebarOpen ? "w-64" : "w-0 lg:w-16"
      )}>
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          {sidebarOpen && (
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary">
                <Leaf className="h-4 w-4 text-sidebar-primary-foreground" />
              </div>
              <span className="font-bold text-sidebar-foreground">KrishiCopilots</span>
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                activeSection === item.id
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div className="border-t border-sidebar-border p-4">
            <p className="text-xs text-sidebar-foreground/50">Admin Panel v1.0</p>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-card px-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-semibold text-foreground capitalize">{activeSection}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search..."
                className="w-64 pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          {activeSection === "dashboard" && (
            <>
              {/* Stats */}
              <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                  <Card key={stat.label}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                          <p className="mt-1 text-2xl font-bold text-foreground">{stat.value}</p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                          <stat.icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-1 text-sm text-primary">
                        <TrendingUp className="h-4 w-4" />
                        {stat.change} from last month
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {/* Recent Farmers */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Farmers</CardTitle>
                    <CardDescription>Newly registered farmers</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead className="w-10"></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentFarmers.slice(0, 5).map((farmer) => (
                          <TableRow key={farmer.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium text-foreground">{farmer.name}</p>
                                <p className="text-xs text-muted-foreground">{farmer.crops}</p>
                              </div>
                            </TableCell>
                            <TableCell className="text-muted-foreground">{farmer.location}</TableCell>
                            <TableCell>
                              <Badge
                                variant={farmer.status === "Active" ? "default" : farmer.status === "Pending" ? "secondary" : "outline"}
                                className={farmer.status === "Active" ? "bg-primary" : ""}
                              >
                                {farmer.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem>View Details</DropdownMenuItem>
                                  <DropdownMenuItem>Edit</DropdownMenuItem>
                                  <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Recent Orders */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Orders</CardTitle>
                    <CardDescription>Latest store transactions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Order ID</TableHead>
                          <TableHead>Product</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {recentOrders.map((order) => (
                          <TableRow key={order.id}>
                            <TableCell className="font-medium text-foreground">{order.id}</TableCell>
                            <TableCell>
                              <div>
                                <p className="text-foreground">{order.product}</p>
                                <p className="text-xs text-muted-foreground">{order.customer}</p>
                              </div>
                            </TableCell>
                            <TableCell className="font-medium text-foreground">{order.amount}</TableCell>
                            <TableCell>
                              <Badge
                                variant={order.status === "Delivered" ? "default" : order.status === "Shipped" ? "secondary" : "outline"}
                                className={order.status === "Delivered" ? "bg-primary" : order.status === "Shipped" ? "bg-accent text-accent-foreground" : ""}
                              >
                                {order.status}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>
            </>
          )}

          {activeSection !== "dashboard" && (
            <Card>
              <CardHeader>
                <CardTitle className="capitalize">{activeSection} Management</CardTitle>
                <CardDescription>Manage all {activeSection} in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input placeholder={`Search ${activeSection}...`} className="w-full pl-9 sm:w-64" />
                  </div>
                  <Button>Add New</Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="w-10"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium text-foreground">#{1000 + i}</TableCell>
                        <TableCell className="text-foreground">Sample {activeSection} {i}</TableCell>
                        <TableCell className="text-muted-foreground">Additional details here</TableCell>
                        <TableCell>
                          <Badge className="bg-primary">Active</Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{i} days ago</TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>View</DropdownMenuItem>
                              <DropdownMenuItem>Edit</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
