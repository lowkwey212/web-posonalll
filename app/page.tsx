import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 z-0">
        <div className="bg-orb bg-orb-pink w-96 h-96 top-10 left-10 animate-floating-orbs"></div>
        <div className="bg-orb bg-orb-yellow w-80 h-80 top-1/3 right-20 animate-floating-orbs animation-delay-200"></div>
        <div className="bg-orb bg-orb-red w-72 h-72 bottom-20 left-1/4 animate-floating-orbs animation-delay-400"></div>
        <div className="bg-orb bg-orb-pink w-64 h-64 bottom-1/3 right-1/3 animate-floating-orbs animation-delay-600"></div>
        <div className="bg-orb bg-orb-yellow w-56 h-56 top-1/2 left-1/2 animate-floating-orbs animation-delay-300"></div>
      </div>

      <div className="fixed inset-0 z-0 animate-colorful-bg opacity-20"></div>

      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Skills />
        <Contact />
      </div>
    </main>
  )
}
