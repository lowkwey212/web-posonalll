"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Coffee, Code, Lightbulb } from "lucide-react"

export function About() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-muted/30 via-background to-muted/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse animation-delay-300" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <div className={`${mounted ? "animate-slide-in-left" : "opacity-0"}`}>
            <Card className="overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-sm">
              <CardContent className="p-0 relative">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent z-10" />
                <img
                  src="/professional-developer-portrait-in-modern-office-s.jpg"
                  alt="Hour Developer"
                  className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 space-y-2">
                  <div className="w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center animate-float">
                    <Code className="w-4 h-4 text-primary" />
                  </div>
                  <div className="w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center animate-float animation-delay-200">
                    <Lightbulb className="w-4 h-4 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content Section */}
          <div className={`space-y-8 ${mounted ? "animate-slide-in-right" : "opacity-0"}`}>
            <div className="space-y-4">
              <Badge variant="outline" className="text-primary border-primary bg-background/80 backdrop-blur-sm">
                <Heart className="w-3 h-3 mr-1" />
                About Me
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-balance bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                Passionate About Creating Digital Magic
              </h2>
            </div>

            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p className="relative">
                <Coffee className="w-5 h-5 text-primary inline mr-2 animate-pulse" />
                I'm a dedicated front end developer with a passion for creating innovative web applications that solve
                real-world problems. My journey in programming started with curiosity and has evolved into a deep love
                for crafting clean, efficient code.
              </p>
              <p>
                <Code className="w-5 h-5 text-accent inline mr-2" />I believe in continuous learning and staying
                up-to-date with the latest technologies. When I'm not coding, you can find me exploring new frameworks,
                contributing to open-source projects, or sharing knowledge with the developer community.
              </p>
              <p>
                <Lightbulb className="w-5 h-5 text-secondary inline mr-2 animate-pulse animation-delay-200" />
                My goal is to build applications that not only function flawlessly but also provide exceptional user
                experiences. I'm always excited to take on new challenges and collaborate with like-minded individuals.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Badge
                variant="secondary"
                className="px-4 py-2 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20"
              >
                🧩 Problem Solver
              </Badge>
              <Badge
                variant="secondary"
                className="px-4 py-2 bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20"
              >
                🤝 Team Player
              </Badge>
              <Badge
                variant="secondary"
                className="px-4 py-2 bg-gradient-to-r from-secondary/10 to-secondary/5 border border-secondary/20"
              >
                ⚡ Quick Learner
              </Badge>
              <Badge
                variant="secondary"
                className="px-4 py-2 bg-gradient-to-r from-muted/50 to-muted/30 border border-muted/40"
              >
                🎯 Detail Oriented
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
