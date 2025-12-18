// Footer Component
// =================
// Main footer section with brand info, social links, back to top button,
// copyright notice, and animated background effects

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const Footer = () => {
  // Get current year for copyright notice
  const currentYear = new Date().getFullYear()

  // Social media links configuration
  // TODO: Update these URLs with actual profile links
  const socialLinks = [
    { icon: Github, href: "https://github.com/holuwadafe", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/adedayo-adewuyi", label: "LinkedIn" },
    { icon: Mail, href: "mailto:holuwadafe@gmail.com", label: "Email" }
  ]

  // Smooth scroll to top functionality
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    // Main Footer Container
    <footer className="relative bg-card/50 border-t border-border">
      <div className="container-width section-padding">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          
          {/* Brand Section - Left Column on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-xl font-bold gradient-text mb-2">Kamorudeen Isawade</h3>
            <p className="text-muted-foreground text-sm">
              Frontend Developer crafting digital experiences
            </p>
          </motion.div>

          {/* Social Links Section - Center Column on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex justify-center space-x-4"
          >
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 rounded-full border border-border hover:border-primary transition-colors hover-glow"
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </motion.a>
            ))}
          </motion.div>

          {/* Back to Top Button - Right Column on Desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="hover-glow"
            >
              <ArrowUp className="h-4 w-4 mr-2" />
              Back to Top
            </Button>
          </motion.div>
        </div>

        {/* Copyright Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t border-border text-center"
        >
          <p className="text-muted-foreground text-sm flex items-center justify-center space-x-1">
            <span>© {currentYear} Kamorudeen Isawade. Built with</span>
            <Heart className="h-4 w-4 text-red-500 animate-pulse" />
            <span>using React & Tailwind CSS</span>
          </p>
        </motion.div>
      </div>

      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Left floating gradient blob */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full"
          style={{
            background: "var(--hero-gradient)",
            filter: "blur(40px)"
          }}
        />
        {/* Right floating gradient blob */}
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.05, 0.1]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full"
          style={{
            background: "var(--hero-gradient)",
            filter: "blur(30px)"
          }}
        />
      </div>
    </footer>
  )
}

export default Footer