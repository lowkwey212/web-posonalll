"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail, Code2, Sparkles } from "lucide-react"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping animation-delay-100" />
        <div className="absolute top-3/4 left-1/3 w-1 h-1 bg-accent rounded-full animate-ping animation-delay-300" />
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-secondary rounded-full animate-ping animation-delay-500" />
        <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-primary/60 rounded-full animate-ping animation-delay-700" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className={`space-y-8 ${mounted ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="space-y-6">
            <div className="flex items-center justify-center space-x-2 text-primary mb-4">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <span className="text-lg font-medium">Welcome to my digital world</span>
              <Sparkles className="w-6 h-6 animate-pulse animation-delay-200" />
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-balance">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent animate-gradient">
                Hour Developer
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              A passionate <span className="text-primary font-semibold">front end developer</span> crafting digital
              experiences with modern technologies and creative solutions
            </p>
          </div>

          <div
            className={`flex justify-center space-x-4 ${mounted ? "animate-fade-in-up animation-delay-200" : "opacity-0"}`}
          >
            <Button
              variant="outline"
              size="lg"
              className="group bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:bg-primary/5"
              asChild
            >
              <a href="https://github.com/lowkwey212" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                GitHub
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="group bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:bg-primary/5"
              asChild
            >
              <a href="https://www.linkedin.com/in/lowkey-iscoming-70640b360/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                LinkedIn
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="group bg-background/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:bg-primary/5"
              asChild
            >
              <a href="mailto:lyhour300408@gmail.com">
                <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Email
              </a>
            </Button>
          </div>

          <div className={`${mounted ? "animate-fade-in-up animation-delay-400" : "opacity-0"}`}>
            <Button
              onClick={scrollToAbout}
              size="lg"
              className="group bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 text-black border-0"
            >
              <Code2 className="mr-2 h-5 w-5 text-black" />
              <span className="text-black font-medium">Discover My Journey</span>
              <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform text-black" />
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full animate-float blur-sm" />
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-gradient-to-br from-accent/20 to-accent/10 rounded-full animate-float animation-delay-200 blur-sm" />
      <div className="absolute top-1/2 right-20 w-12 h-12 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-full animate-float animation-delay-400 blur-sm" />
      <div className="absolute top-1/3 left-1/2 w-8 h-8 bg-gradient-to-br from-primary/15 to-transparent rounded-full animate-float animation-delay-600" />
    </section>
  )
}
