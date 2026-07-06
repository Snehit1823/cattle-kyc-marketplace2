"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Heart, AlertTriangle, Calendar, MapPin, Upload, X, Search, Filter } from "lucide-react"

interface Animal {
  id: string
  name: string
  breed: string
  type: string
  age: string
  image: string
  status: "healthy" | "needs_care"
  disease?: string
  location: string
  registeredDate: string
}

const mockAnimals: Animal[] = [
  {
    id: "1",
    name: "Piyali",
    breed: "Holstein Friesian",
    type: "Cow",
    age: "3 years",
    image: "https://cdn.britannica.com/11/136111-050-174C2796/Holstein-cow.jpg",
    status: "healthy",
    location: "Barn A",
    registeredDate: "2024-01-15",
  },
  {
    id: "2",
    name: "Raja",
    breed: "Angus",
    type: "Bull",
    age: "5 years",
    image: "https://www.cattlemax.com/wp-content/uploads/2025/06/angus-cow-calf-scaled-e1749485119803.jpeg",
    status: "healthy",
    location: "Pasture 2",
    registeredDate: "2023-08-22",
  },
  {
    id: "3",
    name: "Lakshmi",
    breed: "Jersey",
    type: "Cow",
    age: "2 years",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQeqjXqpiW6TYioMtB7YRqCZ_II9IzjXLAGDuL73ls0sYHzwPnIopxkXA&s=10",
    status: "needs_care",
    disease: "Mild Mastitis",
    location: "Barn B",
    registeredDate: "2024-03-10",
  },
  {
    id: "4",
    name: "Nandi",
    breed: "Boer",
    type: "Goat",
    age: "1 year",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ1LLIiloBHvNpIo4I-qia3t03t4zxZVU-_WYNmKPtgw&s=10",
    status: "healthy",
    location: "Goat Pen",
    registeredDate: "2024-02-28",
  },
  {
    id: "5",
    name: "Basanti",
    breed: "Merino",
    type: "Sheep",
    age: "2 years",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUe0U-SZNO6R4sgAy4Z0Ehl93mikBosrKBxkJkFk1-A4-eCRrmlf0u_Ho4&s=10",
    status: "healthy",
    location: "Sheep Meadow",
    registeredDate: "2023-11-05",
  },
  {
    id: "6",
    name: "Anti",
    breed: "Murrah",
    type: "Buffalo",
    age: "4 years",
    image: "https://5.imimg.com/data5/SELLER/Default/2024/1/381585135/DZ/GX/EJ/211034892/high-quality-murrah-buffalo.png",
    status: "needs_care",
    disease: "Hoof Issue",
    location: "Buffalo Shed",
    registeredDate: "2023-06-18",
  },
]

export function BarnyardDashboard() {
  const [animals, setAnimals] = useState<Animal[]>(mockAnimals)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [dragActive, setDragActive] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const healthyCount = animals.filter((a) => a.status === "healthy").length
  const needsCareCount = animals.filter((a) => a.status === "needs_care").length

  const filteredAnimals = animals.filter((animal) => {
    const matchesSearch =
      animal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      animal.breed.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterType === "all" || animal.type.toLowerCase() === filterType.toLowerCase()
    return matchesSearch && matchesFilter
  })

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      const reader = new FileReader()
      reader.onload = () => {
        setSelectedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddAnimal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newAnimal: Animal = {
      id: Date.now().toString(),
      name: formData.get("name") as string,
      breed: formData.get("breed") as string,
      type: formData.get("type") as string,
      age: formData.get("age") as string,
      image: selectedImage || "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=400&h=300&fit=crop",
      status: "healthy",
      location: formData.get("location") as string,
      registeredDate: new Date().toISOString().split("T")[0],
    }
    setAnimals([newAnimal, ...animals])
    setIsAddModalOpen(false)
    setSelectedImage(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Welcome back to your farm!
              </h1>
              <p className="mt-1 text-muted-foreground">
                Manage and monitor all your registered animals in one place
              </p>
            </div>

            {/* Stats Cards */}
            <div className="flex gap-4">
              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Heart className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">{healthyCount}</p>
                    <p className="text-sm text-muted-foreground">Healthy</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-2 border-accent/20 bg-accent/5">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-accent">{needsCareCount}</p>
                    <p className="text-sm text-muted-foreground">Needs Care</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Search, Filter & Add */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search animals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-11 border-2"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-40 h-11 border-2">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Animals</SelectItem>
                <SelectItem value="cow">Cows</SelectItem>
                <SelectItem value="bull">Bulls</SelectItem>
                <SelectItem value="goat">Goats</SelectItem>
                <SelectItem value="sheep">Sheep</SelectItem>
                <SelectItem value="buffalo">Buffalo</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-all font-semibold">
                <Plus className="h-5 w-5" />
                Add New Animal to Barn
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle className="text-xl">Register New Animal</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddAnimal} className="space-y-4">
                {/* Image Upload */}
                <div
                  className={`relative rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                    dragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  {selectedImage ? (
                    <div className="relative">
                      <img
                        src={selectedImage}
                        alt="Selected"
                        className="mx-auto h-32 w-32 rounded-xl object-cover"
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        className="absolute -right-2 -top-2 h-6 w-6"
                        onClick={() => setSelectedImage(null)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                        <Upload className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <p className="text-sm font-medium text-foreground">
                        Drag & drop photo here
                      </p>
                      <p className="text-xs text-muted-foreground">
                        or click to browse
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 cursor-pointer opacity-0"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            const reader = new FileReader()
                            reader.onload = () => setSelectedImage(reader.result as string)
                            reader.readAsDataURL(file)
                          }
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Animal Name</Label>
                    <Input id="name" name="name" placeholder="e.g., Daisy" required className="border-2" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Animal Type</Label>
                    <Select name="type" required>
                      <SelectTrigger className="border-2">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cow">Cow</SelectItem>
                        <SelectItem value="Bull">Bull</SelectItem>
                        <SelectItem value="Goat">Goat</SelectItem>
                        <SelectItem value="Sheep">Sheep</SelectItem>
                        <SelectItem value="Buffalo">Buffalo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="breed">Breed</Label>
                    <Input id="breed" name="breed" placeholder="e.g., Holstein" required className="border-2" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" name="age" placeholder="e.g., 2 years" required className="border-2" />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" placeholder="e.g., Barn A" required className="border-2" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    placeholder="Any health conditions, special care needs..."
                    className="border-2 min-h-20"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setIsAddModalOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1">
                    Register Animal
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Animals Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAnimals.map((animal) => (
            <Card
              key={animal.id}
              className="group overflow-hidden border-2 transition-all duration-300 hover:border-primary/30 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={animal.image}
                  alt={animal.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute right-3 top-3">
                  {animal.status === "healthy" ? (
                    <Badge className="bg-primary/90 text-primary-foreground gap-1.5 px-3 py-1">
                      <Heart className="h-3.5 w-3.5 animate-pulse-heart" />
                      Healthy & Happy
                    </Badge>
                  ) : (
                    <Badge variant="destructive" className="gap-1.5 px-3 py-1">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Needs Care: {animal.disease}
                    </Badge>
                  )}
                </div>

                {/* Animal Type Icon */}
                <div className="absolute left-3 top-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-lg">
                    {animal.type === "Cow" && "🐄"}
                    {animal.type === "Bull" && "🐂"}
                    {animal.type === "Goat" && "🐐"}
                    {animal.type === "Sheep" && "🐑"}
                    {animal.type === "Buffalo" && "🦬"}
                  </div>
                </div>

                {/* Name & Breed */}
                <div className="absolute bottom-3 left-3">
                  <h3 className="text-xl font-bold text-card">{animal.name}</h3>
                  <p className="text-sm text-card/80">{animal.breed}</p>
                </div>
              </div>

              <CardContent className="p-4">
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {animal.age}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {animal.location}
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    View Details
                  </Button>
                  <Button variant="secondary" size="sm" className="flex-1">
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAnimals.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center text-3xl mb-4">
              🐄
            </div>
            <h3 className="text-lg font-semibold text-foreground">No animals found</h3>
            <p className="text-muted-foreground mt-1">Try adjusting your search or filter</p>
          </div>
        )}
      </div>
    </div>
  )
}
