// ============================================
// Main Portfolio Page with 3D Book Animation
// ============================================
// Wraps the entire portfolio in a 3D book opening animation
// The book opens to reveal the portfolio content inside

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import BookContainer from "@/components/BookContainer";

const Index = () => {
  return (
    // 3D Book Container wraps the entire portfolio
    <BookContainer>
      <div className="min-h-screen bg-background">
        {/* Navigation Bar */}
        <Navigation />
        
        {/* Main Portfolio Content */}
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* AI Chatbot */}
        <ChatBot />
      </div>
    </BookContainer>
  );
};

export default Index;
