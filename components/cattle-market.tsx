"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, MapPin, Heart, SlidersHorizontal, X, ChevronRight, Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface Listing {
  id: string
  name: string
  breed: string
  type: string
  age: string
  price: number
  image: string
  location: string
  seller: string
  sellerRating: number
  isFeatured?: boolean
  isNew?: boolean
}

const animalTypes = [
  { value: "all", label: "All Animals", icon: "🐾" },
  { value: "cow", label: "Cows", icon: "🐄" },
  { value: "goat", label: "Goats", icon: "🐐" },
  { value: "sheep", label: "Sheep", icon: "🐑" },
  { value: "buffalo", label: "Buffalo", icon: "🦬" },
]

const mockListings: Listing[] = [
  {
    id: "1",
    name: "Premium Holstein Cow",
    breed: "Holstein Friesian",
    type: "cow",
    age: "3 years",
    price: 85000,
    image: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=500&h=400&fit=crop",
    location: "Punjab, India",
    seller: "Green Valley Farms",
    sellerRating: 4.8,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Healthy Jersey Heifer",
    breed: "Jersey",
    type: "cow",
    age: "2 years",
    price: 65000,
    image: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=500&h=400&fit=crop",
    location: "Haryana, India",
    seller: "Sunrise Dairy",
    sellerRating: 4.5,
    isNew: true,
  },
  {
    id: "3",
    name: "Boer Goat Pair",
    breed: "Boer",
    type: "goat",
    age: "1.5 years",
    price: 25000,
    image: "https://images.unsplash.com/photo-1524024973431-2ad916746881?w=500&h=400&fit=crop",
    location: "Rajasthan, India",
    seller: "Mountain Goats Co.",
    sellerRating: 4.9,
    isFeatured: true,
  },
  {
    id: "4",
    name: "Merino Wool Sheep",
    breed: "Merino",
    type: "sheep",
    age: "2 years",
    price: 18000,
    image: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=500&h=400&fit=crop",
    location: "Kashmir, India",
    seller: "Wool Masters",
    sellerRating: 4.7,
  },
  {
    id: "5",
    name: "Murrah Buffalo",
    breed: "Murrah",
    type: "buffalo",
    age: "4 years",
    price: 120000,
    image: "https://images.unsplash.com/photo-1593695508816-21739d6e5df2?w=500&h=400&fit=crop",
    location: "Gujarat, India",
    seller: "Buffalo King",
    sellerRating: 4.6,
    isNew: true,
  },
  {
    id: "6",
    name: "Angus Bull",
    breed: "Angus",
    type: "cow",
    age: "5 years",
    price: 150000,
    image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=500&h=400&fit=crop",
    location: "Maharashtra, India",
    seller: "Premium Cattle Co.",
    sellerRating: 4.9,
    isFeatured: true,
  },
  {
    id: "7",
    name: "Sirohi Goat",
    breed: "Sirohi",
    type: "goat",
    age: "1 year",
    price: 15000,
    image: "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=500&h=400&fit=crop",
    location: "Rajasthan, India",
    seller: "Desert Goats",
    sellerRating: 4.4,
  },
  {
    id: "8",
    name: "Suffolk Sheep",
    breed: "Suffolk",
    type: "sheep",
    age: "1.5 years",
    price: 22000,
    image: "https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?w=500&h=400&fit=crop",
    location: "Himachal Pradesh, India",
    seller: "Highland Sheep Farm",
    sellerRating: 4.8,
    isNew: true,
  },
]

export function CattleMarket() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 200000])
  const [showFilters, setShowFilters] = useState(false)
  const [favorites, setFavorites] = useState<string[]>([])
  const [sortBy, setSortBy] = useState("featured")

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }

  const filteredListings = mockListings
    .filter((listing) => {
      const matchesSearch =
        listing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.breed.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.location.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesType = selectedType === "all" || listing.type === selectedType
      const matchesPrice = listing.price >= priceRange[0] && listing.price <= priceRange[1]
      return matchesSearch && matchesType && matchesPrice
    })
    .sort((a, b) => {
      if (sortBy === "featured") {
        if (a.isFeatured && !b.isFeatured) return -1
        if (!a.isFeatured && b.isFeatured) return 1
        return 0
      }
      if (sortBy === "price-low") return a.price - b.price
      if (sortBy === "price-high") return b.price - a.price
      if (sortBy === "rating") return b.sellerRating - a.sellerRating
      return 0
    })

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-accent">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary-foreground sm:text-5xl">
              The Cattle Market
            </h1>
            <p className="mt-3 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Find your perfect livestock from trusted sellers across India
            </p>
          </div>

          {/* Search Bar */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name, breed, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 pl-12 pr-4 text-base rounded-xl border-0 bg-background shadow-lg"
              />
            </div>
            <Button
              variant="secondary"
              size="lg"
              className="h-14 px-6 gap-2 rounded-xl shadow-lg"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-5 w-5" />
              Filters
              {(selectedType !== "all" || priceRange[0] > 0 || priceRange[1] < 200000) && (
                <Badge className="ml-1 bg-primary text-primary-foreground">Active</Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Animal Type Selector */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {animalTypes.map((type) => (
              <Button
                key={type.value}
                variant={selectedType === type.value ? "default" : "outline"}
                className={cn(
                  "h-14 px-6 rounded-xl gap-3 text-base transition-all",
                  selectedType === type.value
                    ? "shadow-lg scale-105"
                    : "hover:bg-muted hover:scale-102"
                )}
                onClick={() => setSelectedType(type.value)}
              >
                <span className="text-xl">{type.icon}</span>
                {type.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <Card className="mb-8 border-2 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">Filters</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setPriceRange([0, 200000])
                    setSelectedType("all")
                  }}
                  className="text-muted-foreground"
                >
                  <X className="h-4 w-4 mr-1" />
                  Clear All
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-3">
                  <label className="text-sm font-medium">Price Range</label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={200000}
                    step={5000}
                    className="py-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Rs. {priceRange[0].toLocaleString()}</span>
                    <span>Rs. {priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-medium">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="border-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="featured">Featured First</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                      <SelectItem value="rating">Highest Rated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Count */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredListings.length}</span> listings
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredListings.map((listing) => (
            <Card
              key={listing.id}
              className="group overflow-hidden border-2 transition-all duration-300 hover:border-primary/30 hover:shadow-2xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />

                {/* Badges */}
                <div className="absolute left-3 top-3 flex flex-col gap-2">
                  {listing.isFeatured && (
                    <Badge className="bg-secondary text-secondary-foreground font-semibold">
                      Featured
                    </Badge>
                  )}
                  {listing.isNew && (
                    <Badge className="bg-primary text-primary-foreground font-semibold">
                      New
                    </Badge>
                  )}
                </div>

                {/* Favorite Button */}
                <Button
                  size="icon"
                  variant="ghost"
                  className={cn(
                    "absolute right-3 top-3 h-10 w-10 rounded-full bg-background/80 backdrop-blur-sm transition-all hover:bg-background",
                    favorites.includes(listing.id) && "text-destructive"
                  )}
                  onClick={() => toggleFavorite(listing.id)}
                >
                  <Heart
                    className={cn(
                      "h-5 w-5 transition-all",
                      favorites.includes(listing.id) && "fill-current"
                    )}
                  />
                </Button>

                {/* Price Tag */}
                <div className="absolute bottom-3 left-3">
                  <div className="rounded-lg bg-secondary px-3 py-1.5 shadow-lg">
                    <span className="text-lg font-bold text-secondary-foreground">
                      Rs. {listing.price.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <h3 className="font-bold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                  {listing.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5">{listing.breed} • {listing.age}</p>

                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-accent" />
                  {listing.location}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold">
                      {listing.seller[0]}
                    </div>
                    <div className="text-xs">
                      <p className="font-medium text-foreground line-clamp-1">{listing.seller}</p>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Star className="h-3 w-3 fill-secondary text-secondary" />
                        {listing.sellerRating}
                      </div>
                    </div>
                  </div>
                </div>

                <Button className="w-full mt-4 gap-2 group/btn" size="lg">
                  Meet this Animal
                  <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredListings.length === 0 && (
          <div className="text-center py-16">
            <div className="mx-auto h-20 w-20 rounded-full bg-muted flex items-center justify-center text-4xl mb-4">
              🔍
            </div>
            <h3 className="text-xl font-semibold text-foreground">No listings found</h3>
            <p className="text-muted-foreground mt-2 max-w-md mx-auto">
              {"Try adjusting your filters or search terms to find what you're looking for"}
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery("")
                setSelectedType("all")
                setPriceRange([0, 200000])
              }}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
