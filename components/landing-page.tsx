"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Shield, Zap, Heart, TrendingUp, Users, Award } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Verified KYC",
    description: "Complete animal registration with health records and documentation",
    color: "bg-primary",
  },
  {
    icon: Zap,
    title: "Instant Marketplace",
    description: "Buy and sell livestock with trusted farmers across the country",
    color: "bg-secondary",
  },
  {
    icon: Heart,
    title: "Health Tracking",
    description: "Monitor your animals' health status and get timely alerts",
    color: "bg-accent",
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    description: "Real-time pricing and market trends for informed decisions",
    color: "bg-chart-4",
  },
]

const stats = [
  { value: "50K+", label: "Registered Animals" },
  { value: "10K+", label: "Active Farmers" },
  { value: "Rs. 500Cr+", label: "Trading Volume" },
  { value: "98%", label: "Satisfaction Rate" },
]

const testimonials = [
  {
    quote: "PashuConnect transformed how I manage my dairy farm. The health tracking feature alone has saved thousands in vet bills.",
    author: "Rajesh Kumar",
    role: "Dairy Farmer, Punjab",
    avatar: "RK",
  },
  {
    quote: "Found the perfect Murrah buffalo through the marketplace. The verification system gave me complete confidence in my purchase.",
    author: "Priya Sharma",
    role: "Farm Owner, Haryana",
    avatar: "PS",
  },
  {
    quote: "The breed encyclopedia helped me choose the right sheep breed for my climate. Incredible resource for any farmer!",
    author: "Mohammed Ali",
    role: "Sheep Farmer, Rajasthan",
    avatar: "MA",
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-accent">
        {/* Decorative Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 text-9xl opacity-10">🐄</div>
          <div className="absolute top-40 right-20 text-7xl opacity-10">🐐</div>
          <div className="absolute bottom-20 left-1/4 text-8xl opacity-10">🐑</div>
          <div className="absolute bottom-10 right-1/3 text-6xl opacity-10">🦬</div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="text-center">
            <Badge className="mb-6 bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30 px-4 py-1.5 text-sm font-medium">
              Trusted by 10,000+ Farmers
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block">Your Digital</span>
              <span className="block mt-2">Farm Companion</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/80 sm:text-xl">
              Register, manage, and trade your livestock with confidence. The modern platform that brings transparency and trust to cattle farming.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="h-14 px-8 text-lg bg-background text-primary hover:bg-background/90 shadow-xl"
                asChild
              >
                <Link href="/barnyard">
                  Start Your Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-lg border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <Link href="/market">Explore Marketplace</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Features</Badge>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Everything you need to manage your farm
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From registration to trading, we provide all the tools modern farmers need
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="border-2 transition-all duration-300 hover:border-primary/30 hover:shadow-xl group">
                <CardContent className="p-6">
                  <div className={`${feature.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110`}>
                    <feature.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Discover the Animal Kingdom
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Explore our comprehensive breed encyclopedia. Learn about different animals, their characteristics, care needs, and find the perfect breed for your farm.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/encyclopedia">
                    Explore Encyclopedia
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {["🐄", "🐐", "🐑", "🦬"].map((emoji, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-2xl bg-background border-2 border-border flex items-center justify-center text-6xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
                >
                  {emoji}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Loved by farmers everywhere
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.author} className="border-2">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-secondary text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-foreground mb-6">{`"${testimonial.quote}"`}</p>
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span className="text-sm font-medium">SSL Secured</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              <span className="text-sm font-medium">Government Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="text-sm font-medium">10K+ Verified Farmers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
            Ready to modernize your farm?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Join thousands of farmers who trust PashuConnect for their livestock management
          </p>
          <Button
            size="lg"
            className="mt-8 h-14 px-8 text-lg bg-background text-primary hover:bg-background/90 shadow-xl"
            asChild
          >
            <Link href="/barnyard">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <span className="text-lg">🐄</span>
              </div>
              <span className="text-xl font-bold">
                Cattle<span className="text-primary">KYC</span>
              </span>
            </div>
            <p className="text-sm text-background/60">
              © 2024 PashuConnect. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
