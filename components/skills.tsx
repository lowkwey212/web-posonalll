"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skills = [
  {
    name: "HTML5",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    description: "Semantic markup, accessibility, and modern web standards",
    level: "Advanced",
    color: "from-orange-400 to-red-500",
  },
  {
    name: "JavaScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    description: "ES6+, async/await, DOM manipulation, and modern patterns",
    level: "Advanced",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    description: "Hooks, Context API, component architecture, and state management",
    level: "Intermediate",
    color: "from-blue-400 to-cyan-500",
  },
  {
    name: "Node.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    description: "Server-side JavaScript, Express.js, and RESTful APIs",
    level: "Intermediate",
    color: "from-green-500 to-green-600",
  },
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    description: "Backend development, data processing, and automation",
    level: "Intermediate",
    color: "from-blue-500 to-yellow-500",
  },
  {
    name: "Java",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    description: "Object-oriented programming and enterprise applications",
    level: "Beginner",
    color: "from-red-500 to-orange-600",
  },
]

export function Skills() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-br from-accent/20 to-transparent rounded-full blur-xl animate-pulse animation-delay-200" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <Badge variant="outline" className="text-primary border-primary mb-4 bg-background/80 backdrop-blur-sm">
            My Skills
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Technologies I Master
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Crafting digital experiences with cutting-edge technologies and creative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <Card
              key={skill.name}
              className={`group hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 border-0 bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-sm ${
                mounted ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="relative mx-auto mb-4 w-16 h-16 group-hover:scale-110 transition-all duration-300">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${skill.color} rounded-xl opacity-20 group-hover:opacity-30 transition-opacity blur-sm`}
                  />
                  <div className="relative w-full h-full p-2 bg-background/80 rounded-xl backdrop-blur-sm border border-border/50">
                    <img
                      src={skill.logo || "/placeholder.svg"}
                      alt={`${skill.name} logo`}
                      className="w-full h-full object-contain filter group-hover:drop-shadow-lg transition-all duration-300"
                    />
                  </div>
                </div>
                <CardTitle className="flex items-center justify-between text-lg">
                  <span className="group-hover:text-primary transition-colors">{skill.name}</span>
                  <Badge
                    variant={
                      skill.level === "Advanced" ? "default" : skill.level === "Intermediate" ? "secondary" : "outline"
                    }
                    className="text-xs font-medium"
                  >
                    {skill.level}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-center text-sm leading-relaxed group-hover:text-foreground/80 transition-colors">
                  {skill.description}
                </p>
                <div className="mt-4 w-full bg-muted rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out ${
                      mounted
                        ? skill.level === "Advanced"
                          ? "w-5/6"
                          : skill.level === "Intermediate"
                            ? "w-3/5"
                            : "w-2/5"
                        : "w-0"
                    }`}
                    style={{ transitionDelay: `${index * 200 + 500}ms` }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
