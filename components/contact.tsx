"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, MapPin, Phone, Send, MessageCircle, Zap, Heart } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const { toast } = useToast()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    })
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-muted/40 via-background to-primary/5 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-1/4 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-pulse animation-delay-300" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-morph" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <Badge variant="outline" className="text-primary border-primary mb-4 bg-background/80 backdrop-blur-sm">
            <MessageCircle className="w-3 h-3 mr-1" />
            Get In Touch
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Let's Create Something Amazing Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Have a project in mind? I'd love to hear about it and discuss how we can bring your ideas to life with
            creativity and innovation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-xl">
              <h3 className="text-2xl font-semibold mb-6 flex items-center">
                <Zap className="w-6 h-6 text-primary mr-2" />
                Let's Connect
              </h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 group hover:scale-105 transition-all duration-300">
                  <div className="bg-gradient-to-br from-primary/20 to-primary/10 p-4 rounded-xl group-hover:shadow-lg transition-all duration-300">
                    <Mail className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground group-hover:text-primary transition-colors">
                      lyhour300408@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group hover:scale-105 transition-all duration-300">
                  <div className="bg-gradient-to-br from-accent/20 to-accent/10 p-4 rounded-xl group-hover:shadow-lg transition-all duration-300">
                    <Phone className="h-6 w-6 text-accent group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="text-muted-foreground group-hover:text-accent transition-colors">+885 86882608</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 group hover:scale-105 transition-all duration-300">
                  <div className="bg-gradient-to-br from-secondary/20 to-secondary/10 p-4 rounded-xl group-hover:shadow-lg transition-all duration-300">
                    <MapPin className="h-6 w-6 text-secondary group-hover:scale-110 transition-transform" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground group-hover:text-secondary transition-colors">
                      Cammbodia. Phnom Penh
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20">
                <div className="flex items-center space-x-2 text-primary mb-2">
                  <Heart className="w-4 h-4" />
                  <span className="font-medium">Ready to collaborate?</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  I'm always excited to work on new projects and help bring creative ideas to life. Let's build
                  something extraordinary together!
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-background/90 to-background/70 backdrop-blur-sm">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl flex items-center">
                <Send className="w-6 h-6 text-primary mr-2" />
                Send me a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium flex items-center">
                    Name <span className="text-primary ml-1">*</span>
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="bg-background/50 border-border/50 focus:border-primary/50 focus:bg-background transition-all duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium flex items-center">
                    Email <span className="text-primary ml-1">*</span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="bg-background/50 border-border/50 focus:border-primary/50 focus:bg-background transition-all duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium flex items-center">
                    Message <span className="text-primary ml-1">*</span>
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, ideas, or just say hello..."
                    rows={5}
                    required
                    className="bg-background/50 border-border/50 focus:border-primary/50 focus:bg-background transition-all duration-300 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full group bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300 h-12"
                >
                  <Send className="mr-2 h-5 w-5 group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300" />
                  Send Message
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer transition-opacity duration-300" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
