// Projects Section Component
// =========================
// Showcases featured and additional projects with descriptions, tech stacks,
// and links to GitHub/live demos. Uses alternating layouts for featured projects.

import { motion } from "framer-motion"
import { ExternalLink, Github, Code, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import gamelisting from "/gamelisting.jpg"

const Projects = () => {
  // Project portfolio data
  // TODO: Replace with actual project information, images, and links
  const projects = [
    {
      title: "Game Listing App",
      description: "A frontend game listing solution built with React, API, TailwindCSS and javaScript. Features include search bar, game niche, real-time categories.",
      image: gamelisting,
      tech: ["React", "javeScript", "Node.js", "Tailwind", "API"],
      github: "https://github.com/holuwadafe/Game-listing-app",
      demo: "https://gamelistingapp-khaki.vercel.app/",
      featured: true
    },
    {
      title: "Task Management App",
      description: "A collaborative project management tool with real-time updates, drag-and-drop functionality, and team collaboration features. Built with modern React patterns and state management.",
      image: "/placeholder.svg",
      tech: ["React", "TypeScript", "Zustand", "Socket.io", "Tailwind CSS"],
      github: "https://github.com",
      demo: "https://shedasolutions.com",
      featured: true
    },
    {
      title: "Weather Dashboard",
      description: "An interactive weather application with location-based forecasts, detailed weather analytics, and beautiful data visualizations using charts and maps.",
      image: "/placeholder.svg",
      tech: ["React", "D3.js", "OpenWeather API", "Chart.js", "Framer Motion"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: false
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website showcasing modern web development practices, including this very site you're viewing, with dark mode, smooth animations, and optimized performance.",
      image: "/placeholder.svg",
      tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      github: "https://github.com/holuwadafe",
      demo: "https://demo.example.com",
      featured: false
    },
    {
      title: "Blog Platform",
      description: "A modern blog platform with markdown support, syntax highlighting, SEO optimization, and a clean, readable design focused on content presentation.",
      image: "/placeholder.svg",
      tech: ["Next.js", "MDX", "TypeScript", "Tailwind CSS"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: false
    },
    {
      title: "Chat Application",
      description: "Real-time chat application with multiple rooms, file sharing, emoji support, and user presence indicators. Built with modern real-time technologies.",
      image: "/placeholder.svg",
      tech: ["React", "Socket.io", "Node.js", "MongoDB", "Cloudinary"],
      github: "https://github.com",
      demo: "https://demo.example.com",
      featured: false
    }
  ]

  // Separate featured projects for special layout
  const featuredProjects = projects.filter(project => project.featured)
  // Regular projects displayed in grid layout
  const otherProjects = projects.filter(project => !project.featured)

  return (
    // Main Projects Section Container
    <section id="projects" className="section-padding">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my recent work, highlighting different technologies and problem-solving approaches
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-20">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <Button variant="outline" size="sm" className="hover-glow" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="hover-glow" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>

              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                className={`glass-card p-4 hover-glow ${index % 2 === 1 ? 'lg:order-1' : ''}`}
              >
                <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                  {project.image && project.image !== "/placeholder.svg" ? (
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <Globe className="h-16 w-16 mx-auto text-muted-foreground" />
                        <p className="text-muted-foreground">Project Preview</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <h3 className="text-2xl font-bold text-center mb-12">More Projects</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass-card p-6 hover-glow space-y-4 group"
              >
                <div className="flex items-start justify-between">
                  <Code className="h-8 w-8 text-primary flex-shrink-0" />
                  <div className="flex space-x-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="px-2 py-1 text-xs text-muted-foreground">
                      +{project.tech.length - 3} more
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
