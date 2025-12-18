// Experience & Education Component
// ===============================
// Timeline-style display of work experience, education, and certifications
// with animated cards and achievement highlights

import { motion } from "framer-motion"
import { Calendar, MapPin, Award, GraduationCap, Briefcase } from "lucide-react"

const Experience = () => {
  // Professional experience and education data
  // TODO: Update with actual work experience and education details
  const experiences = [
    {
      type: "work",
      title: "Senior Frontend Developer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: "Leading frontend development for enterprise applications serving 100k+ users. Architected and implemented a component library that reduced development time by 40%.",
      achievements: [
        "Led a team of 5 developers in building a React-based dashboard",
        "Implemented automated testing reducing bugs by 60%",
        "Optimized application performance improving load times by 35%"
      ],
      technologies: ["React", "TypeScript", "Next.js", "GraphQL", "Jest"]
    },
    {
      type: "work",
      title: "Frontend Developer",
      company: "StartupXYZ",
      location: "Remote",
      period: "2020 - 2022",
      description: "Developed responsive web applications from concept to deployment. Collaborated closely with design and backend teams to deliver high-quality user experiences.",
      achievements: [
        "Built 15+ responsive web applications with 99.9% uptime",
        "Introduced modern CI/CD practices improving deployment efficiency",
        "Mentored 3 junior developers in modern frontend technologies"
      ],
      technologies: ["React", "Vue.js", "Sass", "Node.js", "MongoDB"]
    },
    {
      type: "education",
      title: "Bachelor of Computer Science",
      company: "University of Technology",
      location: "Boston, MA",
      period: "2016 - 2020",
      description: "Graduated Magna Cum Laude with focus on web technologies and software engineering. Active member of the Computer Science Society and hackathon participant.",
      achievements: [
        "GPA: 3.8/4.0, Dean's List for 6 consecutive semesters",
        "Winner of 3 university hackathons",
        "Teaching Assistant for Web Development courses"
      ],
      technologies: ["Java", "Python", "JavaScript", "SQL", "Data Structures"]
    }
  ]

  const certifications = [
    {
      name: "AWS Certified Developer",
      issuer: "Amazon Web Services",
      year: "2023",
      credentialId: "AWS-DEV-2023-001"
    },
    {
      name: "React Developer Certification",
      issuer: "Meta",
      year: "2022",
      credentialId: "META-REACT-2022-001"
    },
    {
      name: "Google Analytics Certified",
      issuer: "Google",
      year: "2021",
      credentialId: "GA-CERT-2021-001"
    }
  ]

  return (
    <section id="experience" className="section-padding bg-card/30">
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Experience & Education
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My professional journey and continuous learning path in web development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Timeline */}
          <div className="lg:col-span-2 space-y-8">
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
              
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.title}-${exp.company}`}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative flex items-start space-x-6 pb-8"
                >
                  {/* Timeline Icon */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-16 h-16 rounded-full glass-card flex items-center justify-center hover-glow">
                      {exp.type === "work" ? (
                        <Briefcase className="h-6 w-6 text-primary" />
                      ) : (
                        <GraduationCap className="h-6 w-6 text-accent" />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="glass-card p-6 hover-glow flex-1 space-y-4"
                  >
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground">
                        {exp.title}
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0 text-muted-foreground">
                        <span className="font-medium text-primary">
                          {exp.company}
                        </span>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start space-x-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold text-center">Certifications</h3>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="glass-card p-4 hover-glow space-y-2"
                >
                  <div className="flex items-start space-x-3">
                    <Award className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                    <div className="space-y-1">
                      <h4 className="font-semibold text-sm text-foreground">
                        {cert.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {cert.issuer} • {cert.year}
                      </p>
                      <p className="text-xs text-muted-foreground font-mono">
                        ID: {cert.credentialId}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Skills Progress */}
            <div className="glass-card p-4 space-y-4">
              <h4 className="font-semibold text-center">Skill Proficiency</h4>
              {[
                { skill: "React/TypeScript", level: 95 },
                { skill: "CSS/Design", level: 90 },
                { skill: "Node.js/APIs", level: 85 },
                { skill: "Cloud/DevOps", level: 80 }
              ].map((item, index) => (
                <div key={item.skill} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.skill}</span>
                    <span>{item.level}%</span>
                  </div>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.level}%` }}
                    transition={{ duration: 1, delay: 0.1 * index }}
                    viewport={{ once: true }}
                    className="h-2 bg-primary rounded-full"
                    style={{
                      background: `linear-gradient(90deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)`
                    }}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience