// About Section Component
// ======================
// Personal introduction, skills showcase, and professional highlights
// with animated cards and skill categories

import { motion } from "framer-motion"
import { Code, Palette, Zap, Users } from "lucide-react"

const About = () => {
  // Skills organized by categories
  // TODO: Update with actual skills and add new categories as needed
  const skills = [
    { 
      category: "Frontend", 
      items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"] 
    },
    { 
      category: "Backend", 
      items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"] 
    },
    { 
      category: "Tools", 
      items: ["Git", "Docker", "AWS", "Figma", "VS Code"] 
    },
    { 
      category: "Soft Skills", 
      items: ["Problem Solving", "Team Leadership", "Communication", "Project Management"] 
    }
  ]

  // Professional highlights with icons and descriptions
  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and performant code following best practices."
    },
    {
      icon: Palette,
      title: "UI/UX Focus",
      description: "Creating intuitive and visually appealing interfaces that users love."
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimizing applications for speed, accessibility, and search engines."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working effectively with designers, product managers, and fellow developers."
    }
  ]

  return (
    // Main About Section Container
    <section id="about" className="section-padding bg-card/30">
      <div className="container-width">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate frontend developer with a keen eye for design and user experience
          </p>
        </motion.div>

        {/* Main Content Grid - Two columns on large screens */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Profile and Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Profile Card */}
            <div className="glass-card p-8 hover-glow">
              <div className="flex items-start space-x-6">
                {/* Avatar/Initials */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex-shrink-0 flex items-center justify-center text-2xl font-bold text-primary-foreground"
                >
                  {/* TODO: Replace with actual profile photo */}
                  KI {/* Kamorudeen Isawade initials */}
                </motion.div>
                
                {/* Bio Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">
                    Frontend Developer & UI Enthusiast
                  </h3>
                  {/* TODO: Update bio with personal information */}
                  <p className="text-muted-foreground leading-relaxed">
                    With over 5 years of experience in web development, I specialize in creating 
                    modern, responsive applications using React, TypeScript, and cutting-edge CSS frameworks. 
                    I'm passionate about bridging the gap between design and functionality.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    When I'm not coding, you'll find me exploring new design trends, contributing to 
                    open-source projects, or sharing knowledge through tech talks and blog posts.
                  </p>
                </div>
              </div>
            </div>

            {/* Professional Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 hover-glow"
                >
                  <highlight.icon className="h-8 w-8 text-primary mb-3" />
                  <h4 className="font-semibold mb-2">{highlight.title}</h4>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-center mb-8">Skills & Technologies</h3>
            
            {/* Skills Categories Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {skills.map((skillGroup, index) => (
                <motion.div
                  key={skillGroup.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 hover-glow"
                >
                  <h4 className="font-semibold text-lg mb-4 text-primary">
                    {skillGroup.category}
                  </h4>
                  
                  {/* Individual Skills List */}
                  <div className="space-y-2">
                    {skillGroup.items.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (skillIndex * 0.05), duration: 0.4 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-2"
                      >
                        {/* Skill bullet point */}
                        <div className="w-2 h-2 rounded-full bg-accent" />
                        <span className="text-muted-foreground">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About