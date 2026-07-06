"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Heart, Syringe, Users, TrendingUp, Calendar, Weight, Dna, AlertCircle, Edit2 } from "lucide-react"

interface CattleProfileProps {
  id: string
}

const cattleData: Record<string, any> = {
  "1": {
    id: 1,
    name: "Piyali",
    breed: "Holstein",
    age: 3,
    status: "healthy",
    weight: 650,
    height: 145,
    birthDate: "2021-05-15",
    registrationNumber: "HLS-2021-045682",
    sire: "Champion Duke",
    dam: "Princess May",
    image: "https://cdn.britannica.com/11/136111-050-174C2796/Holstein-cow.jpg",
    lastCheckup: "2024-05-20",
    nextCheckup: "2024-08-20",
    vaccinationRecords: [
      { date: "2024-05-20", vaccine: "Rabies Booster", status: "completed" },
      { date: "2024-04-10", vaccine: "BVD-PI", status: "completed" },
    ],
    medicalHistory: [
      { date: "2024-05-20", condition: "Routine Checkup", notes: "Excellent health condition" },
    ],
    breedingHistory: [
      { date: "2024-01-20", event: "Pregnancy Confirmed", notes: "Due September 2024" },
    ],
    milkProduction: [
      { month: "May 2024", liters: 28.5 },
      { month: "April 2024", liters: 27.8 },
    ],
  },

  "2": {
    id: 2,
    name: "Lakshmi",
    breed: "Jersey",
    age: 5,
    status: "healthy",
    weight: 450,
    height: 135,
    birthDate: "2019-03-12",
    registrationNumber: "JRS-2019-012345",
    sire: "Golden Crown",
    dam: "Ruby Belle",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQeqjXqpiW6TYioMtB7YRqCZ_II9IzjXLAGDuL73ls0sYHzwPnIopxkXA&s=10",
    lastCheckup: "2024-05-18",
    nextCheckup: "2024-08-18",
    vaccinationRecords: [
      { date: "2024-05-18", vaccine: "FMD", status: "completed" },
      { date: "2024-03-22", vaccine: "HS", status: "completed" },
    ],
    medicalHistory: [
      { date: "2024-05-18", condition: "Routine Checkup", notes: "Healthy dairy cow" },
    ],
    breedingHistory: [
      { date: "2023-09-12", event: "Calving", notes: "Healthy female calf born" },
    ],
    milkProduction: [
      { month: "May 2024", liters: 22.4 },
      { month: "April 2024", liters: 21.9 },
    ],
  },

  "3": {
    id: 3,
    name: "Raja",
    breed: "Angus",
    age: 2,
    status: "needs-care",
    weight: 580,
    height: 148,
    birthDate: "2022-08-05",
    registrationNumber: "ANG-2022-078541",
    sire: "Black Titan",
    dam: "Angus Queen",
    image: "https://www.cattlemax.com/wp-content/uploads/2025/06/angus-cow-calf-scaled-e1749485119803.jpeg",
    lastCheckup: "2024-05-10",
    nextCheckup: "2024-06-10",
    vaccinationRecords: [
      { date: "2024-04-10", vaccine: "BVD", status: "completed" },
    ],
    medicalHistory: [
      { date: "2024-05-10", condition: "Minor Foot Infection", notes: "Medication ongoing" },
    ],
    breedingHistory: [],
    milkProduction: [],
  },

  "4": {
    id: 4,
    name: "Kusum",
    breed: "Hereford",
    age: 4,
    status: "healthy",
    weight: 700,
    height: 150,
    birthDate: "2020-02-18",
    registrationNumber: "HRF-2020-112233",
    sire: "Red Baron",
    dam: "Grace",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_IvfDYpAmVsmBTpNqTBCoVYqUl6KBDe9tfsUy7pRUew&s=10",
    lastCheckup: "2024-05-22",
    nextCheckup: "2024-08-22",
    vaccinationRecords: [
      { date: "2024-05-22", vaccine: "Brucellosis", status: "completed" },
    ],
    medicalHistory: [
      { date: "2024-05-22", condition: "Routine Checkup", notes: "Strong and healthy" },
    ],
    breedingHistory: [
      { date: "2023-11-05", event: "Pregnancy Confirmed", notes: "Expected calf in August" },
    ],
    milkProduction: [],
  },

  "5": {
    id: 5,
    name: "Chandni",
    breed: "Guernsey",
    age: 1,
    status: "healthy",
    weight: 350,
    height: 120,
    birthDate: "2023-06-20",
    registrationNumber: "GRN-2023-554411",
    sire: "Golden Prince",
    dam: "Buttercup",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPywF3qHm-uHUqoiJbfNY9wRg0zAKibxIHi_AMOUpzP-eCBV2JQbCmyKwh&s=10",
    lastCheckup: "2024-05-25",
    nextCheckup: "2024-08-25",
    vaccinationRecords: [
      { date: "2024-05-25", vaccine: "FMD", status: "completed" },
    ],
    medicalHistory: [
      { date: "2024-05-25", condition: "Routine Checkup", notes: "Growing normally" },
    ],
    breedingHistory: [],
    milkProduction: [
      { month: "May 2024", liters: 12.5 },
    ],
  },

  "6": {
    id: 6,
    name: "Ganga",
    breed: "Simmental",
    age: 6,
    status: "healthy",
    weight: 750,
    height: 155,
    birthDate: "2018-09-14",
    registrationNumber: "SIM-2018-998877",
    sire: "Mountain King",
    dam: "Snow Queen",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIGE_tDhQl2N30OnIZwprl1sHQ2CXJ2HgvJInE2YeECA&s=10",
    lastCheckup: "2024-05-23",
    nextCheckup: "2024-08-23",
    vaccinationRecords: [
      { date: "2024-05-23", vaccine: "FMD", status: "completed" },
      { date: "2024-02-11", vaccine: "HS", status: "completed" },
    ],
    medicalHistory: [
      { date: "2024-05-23", condition: "Routine Checkup", notes: "Excellent breeding stock" },
    ],
    breedingHistory: [
      { date: "2023-12-10", event: "Calving", notes: "Male calf born healthy" },
    ],
    milkProduction: [
      { month: "May 2024", liters: 24.2 },
      { month: "April 2024", liters: 23.5 },
    ],
  },
}

export function CattleProfile({ id }: CattleProfileProps) {
  console.log("Profile ID:", id)
  const data = cattleData[id] || cattleData["1"]
  const [selectedTab, setSelectedTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-16 z-40">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/cattle">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground">{data.name}</h1>
              <p className="text-sm text-muted-foreground">{data.breed} • {data.age} years old</p>
            </div>
            <Badge
              className={
                data.status === "healthy"
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "bg-amber-500 text-white hover:bg-amber-600"
              }
            >
              {data.status === "healthy" ? "Healthy" : "Needs Care"}
            </Badge>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Main Image & Quick Stats */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden border-0 shadow-lg">
              <img
                src={data.image}
                alt={data.name}
                className="h-96 w-full object-cover"
              />
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Registration Number</p>
                  <p className="font-medium text-foreground">{data.registrationNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Birth Date</p>
                  <p className="font-medium text-foreground">{data.birthDate}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t">
                  <div>
                    <p className="text-xs text-muted-foreground">Weight</p>
                    <p className="font-medium text-foreground">{data.weight} kg</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Height</p>
                    <p className="font-medium text-foreground">{data.height} cm</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Genetics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground">Sire (Father)</p>
                  <p className="font-medium text-foreground">{data.sire}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Dam (Mother)</p>
                  <p className="font-medium text-foreground">{data.dam}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Last Checkup</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <p className="text-sm font-medium">{data.lastCheckup}</p>
                </div>
                <p className="text-xs text-muted-foreground">Next checkup: {data.nextCheckup}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detailed Tabs */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Detailed Records</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview" className="gap-2">
                  <TrendingUp className="h-4 w-4 hidden sm:inline" />
                  <span className="hidden sm:inline">Overview</span>
                  <span className="sm:hidden">Overview</span>
                </TabsTrigger>
                <TabsTrigger value="health" className="gap-2">
                  <Heart className="h-4 w-4 hidden sm:inline" />
                  <span className="hidden sm:inline">Health</span>
                  <span className="sm:hidden">Health</span>
                </TabsTrigger>
                <TabsTrigger value="breeding" className="gap-2">
                  <Users className="h-4 w-4 hidden sm:inline" />
                  <span className="hidden sm:inline">Breeding</span>
                  <span className="sm:hidden">Breeding</span>
                </TabsTrigger>
                <TabsTrigger value="vaccinations" className="gap-2">
                  <Syringe className="h-4 w-4 hidden sm:inline" />
                  <span className="hidden sm:inline">Vaccines</span>
                  <span className="sm:hidden">Vaccines</span>
                </TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-4 pt-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Milk Production</h3>
                  <div className="space-y-2">
                    {data.milkProduction.map((record: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between border-b pb-2">
                        <span className="text-sm text-muted-foreground">{record.month}</span>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 rounded-full bg-muted">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${(record.liters / 30) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{record.liters}L</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Health Tab */}
              <TabsContent value="health" className="space-y-4 pt-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Medical History</h3>
                  {data.medicalHistory.map((record: any, idx: number) => (
                    <div key={idx} className="rounded-lg border border-border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-foreground">{record.condition}</p>
                          <p className="text-sm text-muted-foreground">{record.date}</p>
                        </div>
                        <Heart className="h-4 w-4 text-green-500" />
                      </div>
                      <p className="mt-2 text-sm text-muted-foreground">{record.notes}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Breeding Tab */}
              <TabsContent value="breeding" className="space-y-4 pt-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Breeding History</h3>
                  {data.breedingHistory.length > 0 ? (
                    data.breedingHistory.map((record: any, idx: number) => (
                      <div key={idx} className="rounded-lg border border-border p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-foreground">{record.event}</p>
                            <p className="text-sm text-muted-foreground">{record.date}</p>
                          </div>
                          <Users className="h-4 w-4 text-primary" />
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{record.notes}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No breeding records available</p>
                  )}
                </div>
              </TabsContent>

              {/* Vaccinations Tab */}
              <TabsContent value="vaccinations" className="space-y-4 pt-4">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground">Vaccination Records</h3>
                  {data.vaccinationRecords.map((record: any, idx: number) => (
                    <div key={idx} className="rounded-lg border border-border p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium text-foreground">{record.vaccine}</p>
                          <p className="text-sm text-muted-foreground">{record.date}</p>
                        </div>
                        <Badge className="bg-green-500 text-white hover:bg-green-600">
                          {record.status === "completed" ? "Completed" : "Scheduled"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button className="gap-2 flex-1">
            <Edit2 className="h-4 w-4" />
            Edit Cattle Info
          </Button>
          <Button variant="outline" className="gap-2 flex-1">
            <AlertCircle className="h-4 w-4" />
            Report Issue
          </Button>
          <Button variant="destructive" className="flex-1">
            Archive Cattle
          </Button>
        </div>
      </div>
    </div>
  )
}
