"use client"

import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with real-time inventory management and payment integration.",
    image: "/ecommerce-dashboard.png",
    technologies: ["Next.js", "React", "TypeScript", "Stripe", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates and team collaboration features.",
    image: "/task-management-app.png",
    technologies: ["React", "Firebase", "Tailwind CSS", "WebSocket"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "AI Content Generator",
    description: "AI-powered content generation tool that helps create blog posts, social media content, and more.",
    image: "/ai-content-generator-interface.png",
    technologies: ["Next.js", "OpenAI API", "React", "Vercel AI SDK"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    description: "Real-time analytics dashboard with interactive charts and data visualization capabilities.",
    image: "/analytics-dashboard.png",
    technologies: ["React", "D3.js", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "Social Media App",
    description: "Social networking platform with user profiles, messaging, and feed functionality.",
    image: "/social-media-app-interface.png",
    technologies: ["Next.js", "Supabase", "React", "Real-time DB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 6,
    title: "Weather Forecast App",
    description: "Beautiful weather application with location-based forecasts and interactive maps.",
    image: "/weather-forecast-app.png",
    technologies: ["React", "Weather API", "Mapbox", "Tailwind CSS"],
    liveUrl: "#",
    githubUrl: "#",
  },
]

export function ProjectsGrid() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            A selection of projects I've built showcasing my skills in full-stack development and modern web
            technologies.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              {/* Project image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Project content */}
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1 gap-2" asChild>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" />
                      Live
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 gap-2 bg-transparent" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
