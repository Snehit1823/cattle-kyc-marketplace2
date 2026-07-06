"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ThumbsUp, AlertCircle, Sparkles, UtensilsCrossed, ChevronRight, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

interface BreedInfo {
  id: string
  name: string
  description: string
  image: string
  origin: string
  lifespan: string
  weight: string
  pros: string[]
  cons: string[]
  behavior: string[]
  foods: string[]
}

interface AnimalCategory {
  id: string
  name: string
  icon: string
  color: string
  description: string
  image: string
  breeds: BreedInfo[]
}

const animalCategories: AnimalCategory[] = [
  {
    id: "cow",
    name: "Cows",
    icon: "🐄",
    color: "from-primary/20 to-primary/5",
    description: "Gentle giants of the farm",
    image: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=600&h=400&fit=crop",
    breeds: [
      {
        id: "holstein",
        name: "Holstein Friesian",
        description: "The iconic black and white dairy cow known worldwide for exceptional milk production. Originally from the Netherlands and Germany, they are the most popular dairy breed globally.",
        image: "https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?w=800&h=600&fit=crop",
        origin: "Netherlands & Germany",
        lifespan: "15-20 years",
        weight: "600-700 kg",
        pros: ["Highest milk yield of all breeds", "Adaptable to various climates", "Calm and docile temperament", "Easy to manage in large herds"],
        cons: ["Prone to heat stress", "Requires high-quality feed", "Lower milk fat content", "Can have fertility issues"],
        behavior: ["Social and herd-oriented", "Curious and intelligent", "Establishes hierarchy within groups", "Enjoys routine and consistency"],
        foods: ["Fresh grass and hay", "Corn silage", "Grain concentrates", "Mineral supplements", "Clean water (80-100L daily)"],
      },
      {
        id: "jersey",
        name: "Jersey",
        description: "A smaller dairy breed famous for producing rich, creamy milk with high butterfat content. Originated from the Island of Jersey in the English Channel.",
        image: "https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=800&h=600&fit=crop",
        origin: "Jersey Island, UK",
        lifespan: "15-20 years",
        weight: "350-450 kg",
        pros: ["High butterfat milk (5-6%)", "Feed efficient", "Heat tolerant", "Gentle disposition", "Long productive life"],
        cons: ["Lower total milk volume", "Smaller calves at birth", "Can be skittish if startled", "Premium pricing for animals"],
        behavior: ["Very curious nature", "Forms strong bonds", "Alert and responsive", "Adapts well to different systems"],
        foods: ["Quality pasture grass", "Legume hay", "Balanced grain mix", "Fresh vegetables", "Salt licks"],
      },
      {
        id: "angus",
        name: "Angus",
        description: "A premium beef breed known for exceptional meat quality and marbling. Originally from Scotland, now raised worldwide for high-quality beef production.",
        image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=800&h=600&fit=crop",
        origin: "Scotland",
        lifespan: "18-22 years",
        weight: "550-800 kg",
        pros: ["Superior meat quality", "Excellent marbling", "Naturally polled (no horns)", "Good mothering ability", "Hardy in cold climates"],
        cons: ["Not ideal for hot climates", "Higher feed requirements", "Premium purchase price", "Slower to mature than some breeds"],
        behavior: ["Calm and easy to handle", "Strong maternal instincts", "Protective of calves", "Thrives on open pastures"],
        foods: ["Grass and pasture", "Hay and silage", "Grain for finishing", "Protein supplements", "Mineral blocks"],
      },
    ],
  },
  {
    id: "goat",
    name: "Goats",
    icon: "🐐",
    color: "from-secondary/30 to-secondary/5",
    description: "Playful and intelligent",
    image: "https://images.unsplash.com/photo-1524024973431-2ad916746881?w=600&h=400&fit=crop",
    breeds: [
      {
        id: "boer",
        name: "Boer",
        description: "The premier meat goat breed originating from South Africa. Known for rapid growth rate and excellent meat quality. Distinctive white body with red head.",
        image: "https://images.unsplash.com/photo-1524024973431-2ad916746881?w=800&h=600&fit=crop",
        origin: "South Africa",
        lifespan: "12-20 years",
        weight: "80-135 kg",
        pros: ["Fast growth rate", "Excellent meat quality", "Disease resistant", "Good foraging ability", "Adaptable to various climates"],
        cons: ["Requires good fencing", "Can be expensive to purchase", "Prone to parasites", "Needs regular hoof care"],
        behavior: ["Friendly and social", "Intelligent problem solvers", "Enjoys climbing", "Forms tight family groups"],
        foods: ["Browse and shrubs", "Quality hay", "Grain supplements", "Fresh vegetables", "Mineral supplements"],
      },
      {
        id: "saanen",
        name: "Saanen",
        description: "Known as the Holstein of dairy goats, this Swiss breed produces the most milk of any goat breed. All-white coat and gentle temperament.",
        image: "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?w=800&h=600&fit=crop",
        origin: "Switzerland",
        lifespan: "15-18 years",
        weight: "60-90 kg",
        pros: ["Highest milk production", "Calm temperament", "Easy to milk", "Long lactation period", "Good for beginners"],
        cons: ["Sensitive to sun (white skin)", "Lower butterfat than some breeds", "Needs shade in hot climates", "Can be prone to mastitis"],
        behavior: ["Very gentle nature", "Enjoys human interaction", "Routine-oriented", "Good with children"],
        foods: ["Fresh pasture", "Alfalfa hay", "Dairy goat pellets", "Leafy vegetables", "Fresh browse"],
      },
    ],
  },
  {
    id: "sheep",
    name: "Sheep",
    icon: "🐑",
    color: "from-accent/20 to-accent/5",
    description: "Woolly and wonderful",
    image: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=600&h=400&fit=crop",
    breeds: [
      {
        id: "merino",
        name: "Merino",
        description: "World-renowned for producing the finest and softest wool. Originally from Spain, now Australia is the largest producer. Prized for luxury textiles.",
        image: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?w=800&h=600&fit=crop",
        origin: "Spain",
        lifespan: "10-12 years",
        weight: "55-80 kg",
        pros: ["Finest wool quality", "Multiple shearing per year", "Adaptable to dry climates", "Strong flocking instinct", "Good meat quality too"],
        cons: ["Requires regular shearing", "Prone to flystrike", "Needs good parasite management", "Wool can mat if neglected"],
        behavior: ["Strong flock mentality", "Gentle and calm", "Follow a leader", "Grazes in groups"],
        foods: ["Grass pastures", "Clover and legumes", "Hay in winter", "Grain during pregnancy", "Salt and minerals"],
      },
      {
        id: "suffolk",
        name: "Suffolk",
        description: "A large, fast-growing meat breed with distinctive black face and legs. Originally from England, popular worldwide for commercial lamb production.",
        image: "https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?w=800&h=600&fit=crop",
        origin: "England",
        lifespan: "10-14 years",
        weight: "80-140 kg",
        pros: ["Rapid growth rate", "Excellent meat quality", "Good muscling", "Adaptable to various systems", "Good maternal traits"],
        cons: ["Requires good nutrition", "Less wool production", "Larger frame needs more feed", "Can be dominant in mixed flocks"],
        behavior: ["Active and alert", "Good mothering instincts", "Protective of lambs", "Adaptable temperament"],
        foods: ["Quality grass", "Legume hay", "Grain for finishing", "Root vegetables", "Mineral supplements"],
      },
    ],
  },
  {
    id: "buffalo",
    name: "Buffalo",
    icon: "🦬",
    color: "from-chart-5/20 to-chart-5/5",
    description: "Powerful and productive",
    image: "https://images.unsplash.com/photo-1593695508816-21739d6e5df2?w=600&h=400&fit=crop",
    breeds: [
      {
        id: "murrah",
        name: "Murrah",
        description: "India's most famous dairy buffalo breed, known for high milk yield and rich, creamy milk. The curved horns and jet-black color are distinctive features.",
        image: "https://images.unsplash.com/photo-1593695508816-21739d6e5df2?w=800&h=600&fit=crop",
        origin: "India (Haryana)",
        lifespan: "20-25 years",
        weight: "450-550 kg",
        pros: ["Highest milk yield among buffalo", "Very rich milk (7-8% fat)", "Disease resistant", "Long productive life", "Valuable for dairy industry"],
        cons: ["Needs wallowing/cooling", "Slower breeding rate", "Requires more water", "Not suited for very hot, dry areas"],
        behavior: ["Calm and docile", "Enjoys water and mud", "Strong social bonds", "Protective of calves"],
        foods: ["Green fodder", "Wheat straw", "Cotton seed cake", "Mustard oil cake", "Mineral mixture"],
      },
      {
        id: "nili-ravi",
        name: "Nili-Ravi",
        description: "A premier dairy buffalo from Pakistan and India. Known for consistent milk production and adaptability. Black color with white markings on face and legs.",
        image: "https://images.unsplash.com/photo-1564466809058-bf4114d55352?w=800&h=600&fit=crop",
        origin: "Pakistan & India",
        lifespan: "20-25 years",
        weight: "400-500 kg",
        pros: ["Good milk producer", "Adaptable to different climates", "Good temperament", "Efficient feed converter", "Dual purpose (milk & meat)"],
        cons: ["Needs regular cooling", "Slower growth than cattle", "Longer calving interval", "Requires experienced handling"],
        behavior: ["Gentle disposition", "Loves water bathing", "Herd animals", "Intelligent and trainable"],
        foods: ["Berseem (Egyptian clover)", "Maize fodder", "Rice bran", "Gram husk", "Salt and calcium"],
      },
    ],
  },
]

type Step = "select-animal" | "select-breed" | "view-profile"

export function AnimalEncyclopedia() {
  const [step, setStep] = useState<Step>("select-animal")
  const [selectedCategory, setSelectedCategory] = useState<AnimalCategory | null>(null)
  const [selectedBreed, setSelectedBreed] = useState<BreedInfo | null>(null)

  const handleSelectCategory = (category: AnimalCategory) => {
    setSelectedCategory(category)
    setStep("select-breed")
  }

  const handleSelectBreed = (breed: BreedInfo) => {
    setSelectedBreed(breed)
    setStep("view-profile")
  }

  const handleBack = () => {
    if (step === "view-profile") {
      setStep("select-breed")
      setSelectedBreed(null)
    } else if (step === "select-breed") {
      setStep("select-animal")
      setSelectedCategory(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-accent">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl opacity-30">🐄</div>
          <div className="absolute top-20 right-20 text-6xl opacity-20">🐐</div>
          <div className="absolute bottom-10 left-1/3 text-7xl opacity-25">🐑</div>
          <div className="absolute bottom-5 right-10 text-5xl opacity-30">🦬</div>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-4 mb-4">
            {step !== "select-animal" && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBack}
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20 backdrop-blur-sm">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
                  Animal Kingdom
                </h1>
                <p className="text-primary-foreground/80">
                  Your interactive breed encyclopedia
                </p>
              </div>
            </div>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
            <span className={cn(step === "select-animal" && "text-primary-foreground font-semibold")}>
              Choose Animal
            </span>
            {(step === "select-breed" || step === "view-profile") && (
              <>
                <ChevronRight className="h-4 w-4" />
                <span className={cn(step === "select-breed" && "text-primary-foreground font-semibold")}>
                  {selectedCategory?.name}
                </span>
              </>
            )}
            {step === "view-profile" && (
              <>
                <ChevronRight className="h-4 w-4" />
                <span className="text-primary-foreground font-semibold">{selectedBreed?.name}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Step 1: Select Animal */}
        {step === "select-animal" && (
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl font-bold text-foreground">Choose an Animal</h2>
              <p className="text-muted-foreground mt-2">
                Select an animal category to explore breeds, characteristics, and care guides
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {animalCategories.map((category) => (
                <Card
                  key={category.id}
                  className="group cursor-pointer overflow-hidden border-2 transition-all duration-300 hover:border-primary/30 hover:shadow-2xl hover:-translate-y-1"
                  onClick={() => handleSelectCategory(category)}
                >
                  <div className={cn("p-6 bg-gradient-to-br", category.color)}>
                    <div className="text-6xl mb-3 transition-transform duration-300 group-hover:scale-110 group-hover:animate-wiggle">
                      {category.icon}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{category.description}</p>
                    <div className="mt-3 flex items-center text-sm text-primary font-medium">
                      {category.breeds.length} breeds
                      <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Select Breed */}
        {step === "select-breed" && selectedCategory && (
          <div className="space-y-6">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                Select a {selectedCategory.name.slice(0, -1)} Breed
              </h2>
              <p className="text-muted-foreground mt-2">
                Learn about different breeds and their unique characteristics
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {selectedCategory.breeds.map((breed) => (
                <Card
                  key={breed.id}
                  className="group cursor-pointer overflow-hidden border-2 transition-all duration-300 hover:border-primary/30 hover:shadow-2xl"
                  onClick={() => handleSelectBreed(breed)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={breed.image}
                      alt={breed.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-xl font-bold text-card">{breed.name}</h3>
                      <p className="text-sm text-card/80">{breed.origin}</p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{breed.description}</p>
                    <Button variant="link" className="mt-2 p-0 h-auto text-primary font-medium">
                      View Full Profile
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Breed Profile */}
        {step === "view-profile" && selectedBreed && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={selectedBreed.image}
                alt={selectedBreed.name}
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-card mb-2">
                  {selectedBreed.name}
                </h1>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary" className="text-sm px-3 py-1">
                    {selectedBreed.origin}
                  </Badge>
                  <Badge variant="secondary" className="text-sm px-3 py-1">
                    {selectedBreed.lifespan}
                  </Badge>
                  <Badge variant="secondary" className="text-sm px-3 py-1">
                    {selectedBreed.weight}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Description */}
            <Card className="border-2">
              <CardContent className="p-6">
                <p className="text-lg text-foreground leading-relaxed">{selectedBreed.description}</p>
              </CardContent>
            </Card>

            {/* Info Grid */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Pros */}
              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <ThumbsUp className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">The Good Things</h3>
                  </div>
                  <ul className="space-y-3">
                    {selectedBreed.pros.map((pro, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1.5 h-2 w-2 rounded-full bg-primary shrink-0" />
                        <span className="text-foreground">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Cons */}
              <Card className="border-2 border-accent/20 bg-accent/5">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <AlertCircle className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Care Considerations</h3>
                  </div>
                  <ul className="space-y-3">
                    {selectedBreed.cons.map((con, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="mt-1.5 h-2 w-2 rounded-full bg-accent shrink-0" />
                        <span className="text-foreground">{con}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Behavior */}
              <Card className="border-2 border-secondary/30 bg-secondary/10">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">What They Love</h3>
                  </div>
                  <ul className="space-y-3">
                    {selectedBreed.behavior.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-secondary text-lg">✨</span>
                        <span className="text-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Foods */}
              <Card className="border-2 border-chart-5/30 bg-chart-5/10">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chart-5 text-card">
                      <UtensilsCrossed className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">Favorite Foods</h3>
                  </div>
                  <ul className="space-y-3">
                    {selectedBreed.foods.map((food, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-lg">🍲</span>
                        <span className="text-foreground">{food}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Back to Breeds Button */}
            <div className="flex justify-center pt-4">
              <Button
                variant="outline"
                size="lg"
                onClick={handleBack}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Explore More {selectedCategory?.name}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
