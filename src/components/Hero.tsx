// Hero Section Component
// =====================
// Main landing section with animated introduction, call-to-action buttons,
// social links, and scroll indicator

import { motion } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

const Hero = () => {
  // Smooth scroll to about section
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    // Main Hero Container - Full viewport height
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* First floating gradient blob - rotates and scales */}
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-10"
          style={{
            background: "var(--hero-gradient)",
            filter: "blur(40px)"
          }}
        />
        {/* Second floating gradient blob - counter-rotates */}
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1.2, 1, 1.2]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
          style={{
            background: "var(--hero-gradient)",
            filter: "blur(60px)"
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="container-width relative z-10">
        <div className="text-center space-y-8">
          
          {/* Main Content Section - Staggered animations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Greeting Text */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg md:text-xl text-muted-foreground font-mono"
            >
              Hi, my name is
            </motion.p>

            {/* Name - Main Heading with gradient text effect */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-4xl border rounded text-white rounded md:text-6xl lg:text-7xl font-bold gradient-text glow-text"
            >
              Kamorudeen Isawade
            </motion.h1>

            {/* Role/Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-2xl md:text-4xl lg:text-5xl font-bold text-muted-foreground"
            >
              Frontend Developer
            </motion.h2>

            {/* Description/Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              I craft exceptional digital experiences with modern web technologies, 
              focusing on performance, accessibility, and beautiful user interfaces.
            </motion.p>
          </motion.div>

          {/* Call-to-Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* Primary CTA - View Projects */}
            <Button 
              size="lg" 
              className="hover-glow group px-8 py-6 text-lg"
              onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
              <motion.span
                className="ml-2 group-hover:translate-x-1 transition-transform"
              >
                →
              </motion.span>
            </Button>
            
            {/* Secondary CTA - Download Resume */}
            <Button 
              variant="outline" 
              size="lg"
              className="hover-glow px-8 py-6 text-lg"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </motion.div>

          {/* Social Media Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex justify-center space-x-6"
          >
            {/* Social links array with icons and URLs */}
            {/* TODO: Update these URLs with actual social media profiles */}
            {[
              { icon: Github, href: "https://github.com", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Mail, href: "mailto:kamorudeen@example.com", label: "Email" }
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 rounded-full border border-border hover:border-primary transition-colors hover-glow"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.button
              onClick={scrollToAbout}
              animate={{ y: [0, 10, 0] }} // Bouncing animation
              transition={{ duration: 2, repeat: Infinity }}
              className="p-2 rounded-full border border-border hover:border-primary transition-colors hover-glow"
              aria-label="Scroll to about section"
            >
              <ArrowDown className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero