// AI-Powered ChatBot Component
// ===========================
// Interactive chatbot with knowledge base about portfolio content
// Provides automated responses about skills, experience, and projects

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

// Message interface for type safety
interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
}

const ChatBot = () => {
  // Chat UI state management
  const [isOpen, setIsOpen] = useState(false)
  
  // Messages state with initial bot greeting
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hi! I'm Kamorudeen's AI assistant. I can answer questions about his skills, experience, and projects. What would you like to know?",
      sender: "bot",
      timestamp: new Date()
    }
  ])
  
  // User input and typing indicator states
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  
  // Ref for auto-scrolling to latest message
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Knowledge base for AI responses
  // TODO: Expand with more detailed information and integrate with actual AI service
  const knowledgeBase = {
    skills: [
      "React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion",
      "Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs",
      "Git", "Docker", "AWS", "Figma", "VS Code"
    ],
    experience: "Kamorudeen is a Senior Frontend Developer with over 5 years of experience. He currently works at TechCorp Solutions leading a team of 5 developers and has previously worked at StartupXYZ building responsive web applications.",
    projects: {
      "e-commerce": "Built a full-stack e-commerce platform with React, Node.js, and PostgreSQL featuring payment processing and real-time inventory management.",
      "task management": "Created a collaborative project management tool with real-time updates, drag-and-drop functionality using React and Socket.io.",
      "weather dashboard": "Developed an interactive weather application with location-based forecasts and data visualizations using D3.js and Chart.js."
    },
    contact: "You can reach Kamorudeen at kamorudeen@example.com or through the contact form on this website. He's currently available for new projects and typically responds within 24 hours.",
    availability: "Kamorudeen is currently available for new projects and opportunities. He's open to both full-time positions and freelance work."
  }

  const generateResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()
    
    if (message.includes("skill") || message.includes("technology") || message.includes("tech stack")) {
      return `Alex has expertise in: ${knowledgeBase.skills.join(", ")}. He specializes in modern frontend development with React and TypeScript, and has full-stack capabilities with Node.js and various databases.`
    }
    
    if (message.includes("experience") || message.includes("work") || message.includes("job")) {
      return knowledgeBase.experience
    }
    
    if (message.includes("project")) {
      if (message.includes("e-commerce") || message.includes("ecommerce") || message.includes("shop")) {
        return knowledgeBase.projects["e-commerce"]
      }
      if (message.includes("task") || message.includes("management") || message.includes("project management")) {
        return knowledgeBase.projects["task management"]
      }
      if (message.includes("weather") || message.includes("dashboard")) {
        return knowledgeBase.projects["weather dashboard"]
      }
      return "Alex has worked on several impressive projects including an e-commerce platform, task management app, weather dashboard, and more. Which project would you like to know more about?"
    }
    
    if (message.includes("contact") || message.includes("reach") || message.includes("hire") || message.includes("email")) {
      return knowledgeBase.contact
    }
    
    if (message.includes("available") || message.includes("freelance") || message.includes("full-time")) {
      return knowledgeBase.availability
    }
    
    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return "Hello! I'm here to help answer any questions about Alex's background, skills, or projects. What would you like to know?"
    }
    
    if (message.includes("education") || message.includes("university") || message.includes("degree")) {
      return "Alex has a Bachelor's degree in Computer Science from the University of Technology in Boston, where he graduated Magna Cum Laude with a 3.8 GPA. He was also a Teaching Assistant for Web Development courses."
    }
    
    if (message.includes("certification")) {
      return "Alex holds several professional certifications including AWS Certified Developer (2023), React Developer Certification from Meta (2022), and Google Analytics Certified (2021)."
    }
    
    // Default response
    return "I can help you learn about Alex's skills, experience, projects, education, or how to contact him. What specific information are you looking for?"
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage.trim(),
      sender: "user",
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      content: generateResponse(userMessage.content),
      sender: "bot",
      timestamp: new Date()
    }

    setMessages(prev => [...prev, botResponse])
    setIsTyping(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover-glow ${isOpen ? "hidden" : "flex"} items-center justify-center`}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 z-50 w-80 h-96 glass-card border border-glass-border shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-glass-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">AI Assistant</h3>
                  <p className="text-xs text-muted-foreground">Ask me about Alex</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4 h-64">
              <div className="space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.sender === "user"
                          ? "bg-primary text-primary-foreground ml-auto"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <div className="flex items-start space-x-2">
                        {message.sender === "bot" && (
                          <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        )}
                        {message.sender === "user" && (
                          <User className="h-4 w-4 mt-0.5 flex-shrink-0 order-2" />
                        )}
                        <p className="text-sm leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-secondary text-secondary-foreground p-3 rounded-lg flex items-center space-x-2">
                      <Bot className="h-4 w-4" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-current rounded-full animate-pulse" />
                        <div className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                        <div className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-glass-border">
              <div className="flex space-x-2">
                <Input
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about Alex's skills..."
                  className="flex-1"
                  disabled={isTyping}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  size="sm"
                  className="px-3"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ChatBot