"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Beef, Plus, Search, Heart, TrendingUp, Calendar, Stethoscope, AlertCircle } from "lucide-react"

const mockCattle = [
  {
    id: 1,
    name: "Piyali",
    breed: "Holstein",
    age: 3,
    status: "healthy",
    weight: 650,
    lastCheckup: "2024-05-20",
    image: "https://cdn.britannica.com/11/136111-050-174C2796/Holstein-cow.jpg",
  },
  {
    id: 2,
    name: "lakshmi",
    breed: "Jersey",
    age: 5,
    status: "healthy",
    weight: 450,
    lastCheckup: "2024-05-18",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQeqjXqpiW6TYioMtB7YRqCZ_II9IzjXLAGDuL73ls0sYHzwPnIopxkXA&s=10",
  },
  {
    id: 3,
    name: "Raja",
    breed: "Angus",
    age: 2,
    status: "needs-care",
    weight: 580,
    lastCheckup: "2024-05-10",
    image: "https://www.cattlemax.com/wp-content/uploads/2025/06/angus-cow-calf-scaled-e1749485119803.jpeg",
  },
  {
    id: 4,
    name: "Kusum",
    breed: "Hereford",
    age: 4,
    status: "healthy",
    weight: 700,
    lastCheckup: "2024-05-22",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_IvfDYpAmVsmBTpNqTBCoVYqUl6KBDe9tfsUy7pRUew&s=10",
  },
  {
    id: 5,
    name: "Chandni",
    breed: "Guernsey",
    age: 1,
    status: "healthy",
    weight: 350,
    lastCheckup: "2024-05-25",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPywF3qHm-uHUqoiJbfNY9wRg0zAKibxIHi_AMOUpzP-eCBV2JQbCmyKwh&s=10",
  },
  {
    id: 6,
    name: "Ganga",
    breed: "Simmental",
    age: 6,
    status: "healthy",
    weight: 750,
    lastCheckup: "2024-05-23",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIGE_tDhQl2N30OnIZwprl1sHQ2CXJ2HgvJInE2YeECA&s=10",
  },
]

export function CattleDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBreed, setSelectedBreed] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [showNewCattleForm, setShowNewCattleForm] = useState(false)
  const [newCattle, setNewCattle] = useState({ name: "", breed: "", age: "", weight: "" })

  const filteredCattle = mockCattle.filter((cattle) => {
    const matchesSearch =
      cattle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cattle.breed.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesBreed = selectedBreed === "all" || cattle.breed === selectedBreed
    const matchesStatus = selectedStatus === "all" || cattle.status === selectedStatus
    return matchesSearch && matchesBreed && matchesStatus
  })

  const healthyCattle = mockCattle.filter((c) => c.status === "healthy").length
  const needsCareCattle = mockCattle.filter((c) => c.status === "needs-care").length

  const breeds = Array.from(new Set(mockCattle.map((c) => c.breed)))

  const handleAddCattle = () => {
    console.log("[v0] Adding new cattle:", newCattle)
    setNewCattle({ name: "", breed: "", age: "", weight: "" })
    setShowNewCattleForm(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary/10 to-secondary/10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold text-foreground">My Cattle Inventory</h1>
          <p className="mt-2 text-muted-foreground">Manage and monitor all your cattle in one place</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Total Cattle</CardTitle>
                <Beef className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{mockCattle.length}</p>
              <p className="text-xs text-muted-foreground">{breeds.length} different breeds</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Healthy</CardTitle>
                <Heart className="h-5 w-5 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{healthyCattle}</p>
              <p className="text-xs text-muted-foreground">
                {Math.round((healthyCattle / mockCattle.length) * 100)}% of herd
              </p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">Needs Care</CardTitle>
                <AlertCircle className="h-5 w-5 text-amber-500" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{needsCareCattle}</p>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filters */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Search & Filter</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name or breed..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedBreed} onValueChange={setSelectedBreed}>
                <SelectTrigger className="sm:w-[180px]">
                  <SelectValue placeholder="Filter by breed" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Breeds</SelectItem>
                  {breeds.map((breed) => (
                    <SelectItem key={breed} value={breed}>
                      {breed}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="sm:w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="healthy">Healthy</SelectItem>
                  <SelectItem value="needs-care">Needs Care</SelectItem>
                </SelectContent>
              </Select>
              <Dialog open={showNewCattleForm} onOpenChange={setShowNewCattleForm}>
                <DialogTrigger asChild>
                  <Button className="gap-2 w-full sm:w-auto">
                    <Plus className="h-4 w-4" />
                    Add Cattle
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Cattle</DialogTitle>
                    <DialogDescription>Add a new animal to your inventory</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Cattle Name</Label>
                      <Input
                        id="name"
                        placeholder="e.g., Bella"
                        value={newCattle.name}
                        onChange={(e) => setNewCattle({ ...newCattle, name: e.target.value })}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="breed">Breed</Label>
                      <Select
                        value={newCattle.breed}
                        onValueChange={(value) => setNewCattle({ ...newCattle, breed: value })}
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Select breed" />
                        </SelectTrigger>
                        <SelectContent>
                          {breeds.map((breed) => (
                            <SelectItem key={breed} value={breed}>
                              {breed}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="age">Age (years)</Label>
                        <Input
                          id="age"
                          type="number"
                          placeholder="3"
                          value={newCattle.age}
                          onChange={(e) => setNewCattle({ ...newCattle, age: e.target.value })}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="weight">Weight (kg)</Label>
                        <Input
                          id="weight"
                          type="number"
                          placeholder="650"
                          value={newCattle.weight}
                          onChange={(e) => setNewCattle({ ...newCattle, weight: e.target.value })}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    <Button onClick={handleAddCattle} className="w-full">
                      Add Cattle
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* Cattle Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCattle.map((cattle) => (
            <Link key={cattle.id} href={`/cattle/${cattle.id}`}>
              <Card className="h-full overflow-hidden border-0 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 cursor-pointer">
                <div className="relative h-40 overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                  <img
                    src={cattle.image}
                    alt={cattle.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute right-3 top-3">
                    <Badge
                      className={
                        cattle.status === "healthy"
                          ? "bg-green-500 text-white hover:bg-green-600"
                          : "bg-amber-500 text-white hover:bg-amber-600"
                      }
                    >
                      {cattle.status === "healthy" ? "Healthy" : "Needs Care"}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{cattle.name}</CardTitle>
                  <CardDescription>{cattle.breed}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Age:</span>
                    <span className="font-medium">{cattle.age} years</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Weight:</span>
                    <span className="font-medium">{cattle.weight} kg</span>
                  </div>
                  <div className="flex items-center gap-2 pt-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    Last checkup: {cattle.lastCheckup}
                  </div>
                  <Button variant="outline" className="mt-3 w-full gap-2" size="sm">
                    <TrendingUp className="h-3 w-3" />
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredCattle.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Beef className="mb-4 h-12 w-12 text-muted-foreground" />
              <p className="text-lg font-medium text-foreground">No cattle found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
