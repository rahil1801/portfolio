"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import {
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Calendar,
  GraduationCap,
  Briefcase,
  Code,
  Award,
  User,
  Home,
  FolderOpen,
  Contact,
  BookOpen,
  AlignJustify,
  Book,
  Clapperboard,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download } from "lucide-react"
import Image from "next/image"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import Link from "next/link"
import ContactForm from "@/components/ContactForm"
import { ModeToggle } from "@/components/mode-toggle"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "education", "experience", "projects", "skills", "blog", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "about", label: "About", icon: User },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "skills", label: "Skills", icon: Code },
    { id: "blog", label: "Blog", icon: BookOpen },
    { id: "contact", label: "Contact", icon: Contact },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Minimalist Background */}
      <div className="fixed inset-0 pointer-events-none bg-background transition-colors duration-300" />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl rounded-full bg-background/80 backdrop-blur-md border border-border shadow-sm"
      >
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold tracking-tighter"
            >
              <Link href="/" className="hover:opacity-80 transition-opacity">
                RAHIL.
              </Link>
            </motion.div>

            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item, index) => {
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center cursor-pointer px-4 py-2 rounded-full font-medium transition-all duration-300 text-sm ${activeSection === item.id
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }`}
                  >
                    <span>{item.label}</span>
                  </motion.button>
                )
              })}
              <div className="pl-4 ml-2 border-l border-border">
                <ModeToggle />
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <ModeToggle />
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <AlignJustify className="w-5 h-5 text-foreground" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-48 p-2 mr-3 rounded-2xl bg-background border border-border shadow-lg" align="end">
                  <div className="flex flex-col gap-1">
                    {navItems.map((item, index) => {
                      const Icon = item.icon
                      return (
                        <motion.button
                          key={item.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 * index }}
                          onClick={() => scrollToSection(item.id)}
                          className={`flex items-center cursor-pointer space-x-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${activeSection === item.id
                            ? "bg-foreground text-background"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                            }`}
                        >
                          <Icon size={18} />
                          <span className="font-medium text-sm">{item.label}</span>
                        </motion.button>
                      )
                    })}
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32 pb-20">
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl mx-auto flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-10 inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-full border border-border bg-secondary/50 backdrop-blur-sm"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-foreground font-medium text-sm tracking-wide">
                Open to offers | Currently working as a Production Technical Intern
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 tracking-tighter text-foreground leading-[1.1]"
            >
              Code that <br className="hidden md:block" />
              <span className="text-muted-foreground">delivers results.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl md:text-2xl text-muted-foreground font-medium mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              I'm Rahil Alam, a Full Stack Developer & AI Enthusiast building scalable, high-performance web applications.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
            >
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="w-full sm:w-auto cursor-pointer bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-7 rounded-full transition-all duration-300 font-semibold text-lg shadow-xl shadow-primary/20"
              >
                Book a call
              </Button>
              <Button
                onClick={() => scrollToSection("projects")}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto cursor-pointer border-border text-foreground hover:bg-secondary px-10 py-7 rounded-full transition-all duration-300 font-medium text-lg bg-background"
              >
                View Latest Work
              </Button>
              <Button
                onClick={() => window.open("https://drive.google.com/file/d/1DZdzEs9LnutoHOI0Bl87lZTOADHOL56q/view?usp=sharing", "_blank")}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto cursor-pointer border-border text-foreground hover:bg-secondary px-10 py-7 rounded-full transition-all duration-300 font-medium text-lg bg-background"
              >
                Download Resume
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-10 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground tracking-tight">About Me</h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="md:col-span-12 lg:col-span-7"
            >
              <Card className="bg-background border border-border shadow-sm overflow-hidden h-full">
                <CardContent className="p-8 md:p-10 relative">
                  <div className="relative z-10">
                    <p className="text-foreground/90 md:text-lg leading-relaxed mb-6 font-medium">
                      I'm a passionate Full Stack Web Developer and Software Developer completed my Bachelor's in
                      Computer Science Engineering. With hands-on experience in the MERN stack and machine learning, I
                      love creating innovative solutions that make a difference.
                    </p>
                    <p className="text-foreground/80 md:text-lg leading-relaxed mb-8">
                      My journey in tech has been driven by curiosity and a desire to solve real-world problems through
                      code. I've worked on various projects ranging from real-time online auction systems to AI-powered Workflow Builders.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                      <div className="flex items-center space-x-2 bg-secondary px-4 py-2 rounded-full border border-border">
                        <MapPin className="text-muted-foreground w-4 h-4" />
                        <span>MP, India</span>
                      </div>
                      <div className="flex items-center space-x-2 bg-secondary px-4 py-2 rounded-full border border-border">
                        <Calendar className="text-primary w-4 h-4" />
                        <span>Open to offers</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="md:col-span-12 lg:col-span-5 space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-background border border-border shadow-sm group hover:border-primary/30 transition-colors duration-300">
                  <CardContent className="p-8 text-center flex flex-col items-center justify-center h-full">
                    <div className="text-5xl font-black text-foreground mb-2 tracking-tighter group-hover:text-primary transition-colors">8.15</div>
                    <div className="font-medium text-muted-foreground">CGPA</div>
                  </CardContent>
                </Card>
                <Card className="bg-background border border-border shadow-sm group hover:border-primary/30 transition-colors duration-300">
                  <CardContent className="p-8 text-center flex flex-col items-center justify-center h-full">
                    <div className="text-5xl font-black text-foreground mb-2 tracking-tighter group-hover:text-primary transition-colors">5+</div>
                    <div className="font-medium text-muted-foreground">Projects built</div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-background border border-border shadow-sm">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
                    <Award className="text-muted-foreground w-5 h-5" /> Quick Facts
                  </h3>
                  <ul className="space-y-4 text-muted-foreground font-medium">
                    <li className="flex items-start gap-3"><span className="text-primary mt-1 text-xs">■</span> Experienced in MERN Stack</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1 text-xs">■</span> Machine Learning & Agentic AI</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1 text-xs">■</span> Cloud Deployments (Vercel, AWS)</li>
                    <li className="flex items-start gap-3"><span className="text-primary mt-1 text-xs">■</span> Agile Development Methodologies</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-24 relative z-10 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">Education</h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </motion.div>

          <div className="max-w-4xl space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:ml-[2.25rem] before:h-full before:w-px before:bg-border">

            {/* Degree */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative flex items-start gap-8 group"
            >
              <div className="flex justify-center mt-1 w-10 h-10 rounded-full border border-border bg-background text-muted-foreground shadow-sm shrink-0 relative z-10 group-hover:border-primary group-hover:text-primary transition-colors">
                <GraduationCap size={18} className="my-auto" />
              </div>
              <div className="w-full p-8 rounded-2xl bg-secondary/30 border border-border transition-colors hover:border-primary/20">
                <div className="flex flex-col gap-2 mb-4">
                  <Badge variant="outline" className="w-fit bg-background text-foreground border-border text-xs rounded-full px-3 py-1">2021 - 2025</Badge>
                  <h3 className="text-2xl font-bold text-foreground tracking-tight">B.Tech in Computer Science</h3>
                </div>
                <div className="text-muted-foreground mb-6">
                  <p className="text-foreground font-medium">Hitkarini College of Engineering and Technology</p>
                  <p className="text-sm mt-1 mb-4">Jabalpur, MP • CGPA: 8.15/10.0</p>
                </div>
                <div>
                  <h5 className="text-sm font-semibold mb-3 text-foreground uppercase tracking-wider text-xs">Coursework</h5>
                  <div className="flex flex-wrap gap-2">
                    {["Algorithms", "OS", "DBMS", "Web Dev", "Machine Learning"].map((course) => (
                      <Badge key={course} variant="outline" className="bg-background/50 text-muted-foreground border-border hover:bg-background transition-colors">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* School 12th */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative flex items-start gap-8 group"
            >
              <div className="flex justify-center mt-1 w-10 h-10 rounded-full border border-border bg-background text-muted-foreground shadow-sm shrink-0 relative z-10 group-hover:border-primary group-hover:text-primary transition-colors">
                <BookOpen size={18} className="my-auto" />
              </div>
              <div className="w-full p-8 rounded-2xl bg-secondary/30 border border-border transition-colors hover:border-primary/20">
                <div className="flex flex-col gap-2 mb-4">
                  <Badge variant="outline" className="w-fit bg-background text-foreground border-border text-xs rounded-full px-3 py-1">2020</Badge>
                  <h3 className="text-2xl font-bold text-foreground tracking-tight">High School Certificate (12th)</h3>
                </div>
                <div className="text-muted-foreground">
                  <p className="text-foreground font-medium">Little Kingdom School</p>
                  <p className="text-sm mt-1">CBSE Board • 77.8%</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative z-10 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">Experience</h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
          </motion.div>

          <div className="max-w-4xl space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-background border border-border shadow-sm overflow-hidden transition-all duration-300 hover:border-border group pl-0">
                <div className="absolute top-0 left-0 w-1 h-full bg-border group-hover:bg-primary transition-colors"></div>
                <CardContent className="p-8 md:pl-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-1 tracking-tight">Production Technical Intern</h3>
                      <h4 className="text-lg text-muted-foreground font-medium">Ardem Data Services Pvt. Ltd.</h4>
                    </div>
                    <Badge variant="outline" className="w-fit bg-secondary text-foreground border-border text-sm whitespace-nowrap px-4 py-1.5 rounded-full">
                      Mar 2026 - Present
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <p className="text-foreground font-semibold">Locaton: Lucknow, Uttar Pradesh, India | Remote</p>
                    <ul className="space-y-3 text-muted-foreground leading-relaxed list-none ml-0">
                      <li className="flex items-start"><span className="text-primary mr-3 text-lg leading-none mt-1">▹</span> Managing end-to-end production workflows, ensuring accurate data processing, quality validation, and timely output delivery</li>
                      <li className="flex items-start"><span className="text-primary mr-3 text-lg leading-none mt-1">▹</span> Coordinating with cross-functional technical teams to resolve client requests, improve processes, and enhance operational efficiency</li>
                      <li className="flex items-start"><span className="text-primary mr-3 text-lg leading-none mt-1">▹</span> Handling non-accounting PO operations and client interactions while strictly adhering to SOPs and defined SLAs</li>
                      <li className="flex items-start"><span className="text-primary mr-3 text-lg leading-none mt-1">▹</span> Maintaining detailed documentation, reports, and process records to support audit readiness and performance tracking</li>
                    </ul>
                    <div className="flex flex-wrap gap-2 pt-6">
                      {["Python", "SQL", "Excel", "MS Office", "Team Management", "Communication"].map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-secondary/50 text-muted-foreground hover:bg-secondary border border-transparent hover:border-border transition-colors rounded-md font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-background border border-border shadow-sm overflow-hidden transition-all duration-300 hover:border-border group pl-0">
                <div className="absolute top-0 left-0 w-1 h-full bg-border group-hover:bg-primary transition-colors"></div>
                <CardContent className="p-8 md:pl-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-1 tracking-tight">Web Developer Intern</h3>
                      <h4 className="text-lg text-muted-foreground font-medium">Edunet Foundation Ltd.</h4>
                    </div>
                    <Badge variant="outline" className="w-fit bg-secondary text-foreground border-border text-sm whitespace-nowrap px-4 py-1.5 rounded-full">
                      Dec 2024 - Mar 2025
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <p className="text-foreground font-semibold">Project: Auctioneer (Online Auction Platform)</p>
                    <ul className="space-y-3 text-muted-foreground leading-relaxed list-none ml-0">
                      <li className="flex items-start"><span className="text-primary mr-3 text-lg leading-none mt-1">▹</span> Engineered a full-stack auction platform supporting 100+ concurrent users using MERN Stack and Socket.io for real-time bidding.</li>
                      <li className="flex items-start"><span className="text-primary mr-3 text-lg leading-none mt-1">▹</span> Integrated JWT with httpOnly cookies and Firebase Google Authentication for secure authentication and optimized RESTful APIs for scalability.</li>
                      <li className="flex items-start"><span className="text-primary mr-3 text-lg leading-none mt-1">▹</span> Established a CI/CD pipeline through GitHub Actions for automated builds and testing, deploying the frontend on Netlify and backend on Vercel.</li>
                    </ul>
                    <div className="flex flex-wrap gap-2 pt-6">
                      {["MERN Stack", "Socket.io", "JWT", "CI/CD", "GitHub Actions", "Firebase"].map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-secondary/50 text-muted-foreground hover:bg-secondary border border-transparent hover:border-border transition-colors rounded-md font-normal">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {/* Projects Section */}
      <section id="projects" className="py-24 relative z-10 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">Selected Work</h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
            <p className="mt-6 text-muted-foreground md:text-lg max-w-2xl">A collection of my latest web development, AI integration, and design projects.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto mb-16">
            {[
              {
                title: "Workflow Builder (AI-Powered)",
                description: "Architected a full-stack AI-powered Platform enabling dynamic visual workflow creation and automation.",
                tech: ["MERN Stack", "LLM Integration", "React Flow", "MongoDB"],
                link: "https://flowspark-workflow.vercel.app/",
                github: null,
                imageUrl: "https://ik.imagekit.io/gb1xikk8rr/Nibras%20Portfolio%20Projects/Screenshot%20(37).png",
              },
              {
                title: "AI Operations Assistant",
                description: "Architected an agentic AI system implementing structured reasoning pipelines with Groq LLaMA 3.",
                tech: ["Python", "Groq LLaMA", "Multi-Agent System", "Streamlit"],
                link: "https://aioperationsassistant.streamlit.app/",
                github: null,
                imageUrl: "https://ik.imagekit.io/gb1xikk8rr/Nibras%20Portfolio%20Projects/Screenshot%20(38).png",
              },
              {
                title: "AI Test Case Generator",
                description: "Developed an autonomous AI Agent using CrewAI to generate structured software test cases directly from requirements.",
                tech: ["Python", "CrewAI", "Gemini API", "Agentic AI"],
                link: null,
                github: null,
                imageUrl: "https://ik.imagekit.io/gb1xikk8rr/Nibras%20Portfolio%20Projects/Screenshot%20(36).png",
              },
              {
                title: "Intent-Based Chatbot",
                description: "Developed an intelligent intent-classification chatbot using Python, NLP preprocessing, Keras, and NLTK.",
                tech: ["Python", "NLP", "Machine Learning", "Streamlit"],
                link: "https://intent-based-chatbot-rahil1801.streamlit.app/",
                github: "https://github.com/rahil1801/chatbot",
                imageUrl: "https://ik.imagekit.io/gb1xikk8rr/Nibras%20Portfolio%20Projects/1753088159901.png",
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-50px" }}
              >
                <div className="group relative rounded-3xl overflow-hidden bg-secondary border border-border transition-all duration-500 hover:shadow-xl hover:border-border/80">
                  {/* Image Placeholder */}
                  <div className="relative aspect-[4/3] w-full bg-muted overflow-hidden">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} alt={project.title} className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground/50 transition-transform duration-700 group-hover:scale-105">
                        [ Project Image Placeholder ]
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-8 bg-background relative z-10">
                    <h3 className="text-2xl font-bold text-foreground mb-3 tracking-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-secondary/50 text-muted-foreground border-transparent px-3 py-1 font-medium">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      {project.link && (
                        <Button onClick={() => window.open(project.link ? project.link : "", "_blank")} className="rounded-full px-6 font-semibold bg-foreground text-background hover:bg-foreground/90">
                          Visit Site
                        </Button>
                      )}
                      {project.github && (
                        <Button variant="outline" onClick={() => window.open(project.github ? project.github : "", "_blank")} className="rounded-full px-6 font-semibold border-border hover:bg-secondary">
                          <Github size={16} className="mr-2" /> Code
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <h3 className="text-3xl font-bold text-foreground mb-4 tracking-tight">Other Projects</h3>
            <div className="w-16 h-1 bg-border mx-auto rounded-full mb-10"></div>
          </motion.div>

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Medical Insurance Predictor",
                description: "Built a ML model using Python and Logistic Regression to predict medical insurance costs.",
                tech: ["Python", "Scikit", "Streamlit"],
                link: "https://github.com/rahil1801/MediPredict",
                github: "https://github.com/rahil1801/MediPredict",
              },
              {
                title: "Blogging Application",
                description: "Developed a full-stack blogging platform using MERN Stack with secure authentication.",
                tech: ["MERN", "Redux", "MongoDB"],
                link: "https://jeviknows.com",
                github: null,
              },
            ].map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-background border border-border transition-all duration-300 h-full group hover:border-border/80 hover:shadow-md">
                  <CardContent className="p-6 h-full flex flex-col justify-between">
                    <div>
                      <h4 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors tracking-tight">
                        {project.title}
                      </h4>
                      <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs bg-secondary/50 text-muted-foreground border-transparent px-2 py-0.5">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      {project.link && (
                        <Button
                          onClick={() => window.open(project.link ? project.link : "", "_blank")}
                          variant="secondary"
                          size="sm"
                          className="font-medium px-4 h-9"
                        >
                          <ExternalLink size={14} className="mr-2" /> View
                        </Button>
                      )}
                      {project.github && (
                        <Button
                          onClick={() => window.open(project.github ? project.github : "", "_blank")}
                          variant="outline"
                          size="sm"
                          className="font-medium px-4 h-9 border-border hover:bg-secondary"
                        >
                          <Github size={14} className="mr-2" /> Code
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Services & Expertise Section */}
      <section id="skills" className="py-24 relative z-10 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">Services & Expertise</h2>
            <div className="w-16 h-1 bg-primary rounded-full"></div>
            <p className="mt-6 text-muted-foreground md:text-lg max-w-2xl">Specialized in building scalable applications, AI integrations, and responsive interfaces.</p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Full Stack Development",
                  desc: "Building highly responsive, scalable MERN stack web applications from backend architecture to frontend UI.",
                  skills: ["React", "Next.js", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
                  icon: <Code size={32} strokeWidth={1.5} />,
                },
                {
                  title: "AI & ML Integration",
                  desc: "Designing and integrating agentic AI systems, LLM workflows, and data processing pipelines.",
                  skills: ["Python", "NLP", "Machine Learning", "Groq LLaMA", "Streamlit"],
                  icon: <Code size={32} strokeWidth={1.5} />,
                },
                {
                  title: "Cloud & Architecture",
                  desc: "Deploying and managing automated CI/CD pipelines and resilient cloud infrastructure.",
                  skills: ["AWS", "Docker", "Vercel", "GitHub Actions", "Git"],
                  icon: <FolderOpen size={32} strokeWidth={1.5} />,
                },
              ].map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-background border border-border shadow-sm transition-all duration-300 h-full group hover:border-primary/50">
                    <CardContent className="p-8">
                      <div className="mb-6 p-4 w-16 h-16 rounded-2xl bg-secondary text-foreground group-hover:bg-primary group-hover:text-background transition-colors flex items-center justify-center">
                        {service.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-foreground tracking-tight mb-4">{service.title}</h3>
                      <p className="text-muted-foreground mb-8 leading-relaxed">
                        {service.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 text-sm font-medium">
                        {service.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="bg-transparent text-foreground border-border hover:bg-secondary px-3 py-1"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-20"
            >
              <h3 className="text-3xl font-bold mb-8 text-foreground tracking-tight">Certifications & Training</h3>
              <div className="w-16 h-1 bg-border mb-10"></div>

              <div className="flex flex-col w-full gap-4">
                {[
                  {
                    id: "1",
                    title: "Mastering Data Science - Analysis to Application",
                    issuer: "Udemy",
                    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-33639e95-03aa-4946-bc8b-9de986346020.pdf",
                    date: "Sept 2025",
                    desc: "Successfully completed the Mastering Data Science - Analysis to Application on Udemy, taught by Aditya Wadkar | Project Maker."
                  },
                  {
                    id: "2",
                    title: "React, NodeJS, Express & MongoDB - The Fullstack Guide",
                    issuer: "Udemy",
                    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-d081ad15-a1c9-42ec-875f-f595dc56cedc.pdf",
                    date: "July 2025",
                    desc: "Successfully completed the MERN Fullstack Guide (React, NodeJS, Express & MongoDB) on Udemy, taught by Maximilian Schwarzmüller & Manuel Lorenz (Academind)."
                  },
                  {
                    id: "3",
                    title: "Internship on Artificial Intelligence and Data Analytics",
                    issuer: "Edunet Foundation",
                    link: "https://drive.google.com/file/d/1KTgdRPTj2XhQlfMJl-osM6KjipUg4ieI/view?usp=sharing",
                    date: "Jan 2025",
                    desc: "Completed 4-week virtual internship on Artificial Intelligence and Data Analytics focused on Green Skills, organized by AICTE, Shell India Markets Private Limited and Edunet Foundation under Skills4Future program"
                  },
                ].map((cert: any) => (
                  <div key={cert.id} className="p-6 rounded-2xl bg-background border border-border transition-colors hover:border-primary/50 flex flex-col md:flex-row md:items-start justify-between gap-6 group">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors tracking-tight">{cert.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed max-w-3xl">
                        {cert.desc}
                      </p>
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge variant="outline" className="bg-transparent text-foreground border-border px-3 py-1">
                          {cert.issuer}
                        </Badge>
                        <span className="text-muted-foreground text-sm">
                          {cert.date}
                        </span>
                      </div>
                    </div>
                    <Button
                      onClick={() => window.open(cert.link ? cert.link : "", "_blank")}
                      variant="secondary"
                      className="rounded-full px-6 font-semibold"
                    >
                      <ExternalLink size={16} className="mr-2" />
                      Verify
                    </Button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Blog & Articles</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto rounded-full mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
              I love sharing my knowledge and experiences through writing. Check out my latest articles on web
              development, machine learning, and technology trends.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <Card className="bg-background border border-border overflow-hidden">
                <CardContent className="p-12 relative">
                  <BookOpen className="w-16 h-16 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold text-foreground mb-4 tracking-tight">Medium Blog</h3>
                  <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    On Medium, I write about my experiences in web development, share tutorials, and discuss the latest
                    trends in technology. From MERN stack development to machine learning insights, you'll find valuable
                    content for developers at all levels.
                  </p>
                  <Button
                    onClick={() => {
                      window.open("https://medium.com/@rahilalam80", "_blank")
                    }}
                    size="lg"
                    className="cursor-pointer bg-foreground text-background font-semibold px-8 py-6 rounded-full hover:bg-foreground/90 transition-all duration-300"
                  >
                    <BookOpen className="mr-2" size={20} />
                    Read My Articles
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                {
                  title: "Building an Online Auction Platform with MERN Stack",
                  description: "A comprehensive guide on engineering a real-time auction platform with WebSockets, robust authentication, and scalable design.",
                  category: "Web Development",
                  link: "https://medium.com/@rahilalam80/building-a-real-time-online-auction-platform-with-mern-stack-socket-io-0cd6ebfb6581"
                },
                {
                  title: "Building Real-World AI Applications with Gemini & Imagen on Google Vertex AI",
                  description: "Building AI-powered applications using Google’s Vertex AI platform, integrating Gemini for natural language processing and multimodal capabilities.",
                  category: "Artificial Intelligence",
                  link: "https://medium.com/@rahilalam80/building-real-world-ai-applications-with-gemini-imagen-on-google-vertex-ai-ef6b68d16552"
                },
                {
                  title: "My Experience completing the “Prompt Design in Vertex AI” Skill Badge",
                  description: "Completed the Prompt Design in Vertex AI Skill Badge by Google Cloud, and I’m thrilled to share my experience with everyone!",
                  category: "Cloud Computing",
                  link: "https://medium.com/@rahilalam80/my-experience-completing-the-prompt-design-in-vertex-ai-skill-badge-181a8a7ec9aa"
                },
              ].map((article, index) => (
                <Card
                  key={index}
                  className="bg-secondary/30 border border-border transition-all duration-300 h-full group hover:border-border/80 hover:bg-secondary/50"
                >
                  <CardContent className="p-8 h-full flex flex-col items-start text-left">
                    <Badge variant="outline" className="bg-background text-muted-foreground border-border mb-6 px-3 py-1 font-medium">{article.category}</Badge>
                    <h4 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors line-clamp-3 tracking-tight">{article.title}</h4>
                    <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-4 leading-relaxed">{article.description}</p>
                    <Button
                      onClick={() => window.open(article.link ? article.link : "", "_blank")}
                      variant="link"
                      className="text-foreground p-0 h-auto font-semibold hover:text-primary mt-auto"
                    >
                      Read Article <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative z-10 bg-secondary/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">Get In Touch</h2>
            <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl">
              I'm always open to discussing new opportunities, interesting projects, or just having a chat about
              technology.
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-6 tracking-tight">Contact Information</h3>
                    <div className="space-y-4">
                      {[
                        {
                          icon: Mail,
                          title: "Email",
                          value: "rahilalam80@gmail.com",
                          href: "mailto:rahilalam80@gmail.com",
                        },
                        {
                          icon: Phone,
                          title: "Phone",
                          value: "+91 9301582948",
                          href: "tel:+919301582948",
                        },
                        {
                          icon: MapPin,
                          title: "Location",
                          value: "MP, India",
                          href: "#",
                        },
                      ].map((contact, index) => (
                        <div key={index} className="flex items-center space-x-6 p-6 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors cursor-pointer group">
                          <div className="p-3 bg-secondary rounded-full group-hover:bg-primary/10 transition-colors">
                            <contact.icon className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                          </div>
                          <div>
                            <h4 className="text-sm text-muted-foreground font-medium mb-1 uppercase tracking-wider">{contact.title}</h4>
                            <a href={contact.href} className="text-foreground font-semibold text-lg hover:text-primary transition-colors">
                              {contact.value}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4 pt-6 border-t border-border">
                    <a
                      href="https://github.com/rahil1801"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background border border-border rounded-full hover:bg-foreground hover:text-background transition-colors duration-300"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/rahil-alam-541a9b198/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background border border-border rounded-full hover:bg-foreground hover:text-background transition-colors duration-300"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="https://medium.com/@rahilalam80"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background border border-border rounded-full hover:bg-foreground hover:text-background transition-colors duration-300"
                    >
                      <Book className="w-5 h-5" />
                    </a>
                    <a
                      href="https://www.upwork.com/freelancers/~017de4d4fd56f7a391?mp_source=share"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-background border border-border rounded-full hover:bg-foreground hover:text-background transition-colors duration-300"
                    >
                      <Clapperboard className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-background border border-border shadow-sm h-full">
                  <CardHeader className="pb-6">
                    <CardTitle className="text-2xl font-bold text-foreground tracking-tight">Send Message</CardTitle>
                    <CardDescription className="text-muted-foreground pt-2">
                      Fill out the form below and I'll get back to you as soon as possible.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6 text-sm p-4 bg-secondary/80 text-foreground rounded-lg border border-border font-medium flex items-start gap-3">
                      <span className="font-bold text-lg leading-none">⚠️</span>
                      <p>Due to server load, emails might sometimes be delayed. Please connect on LinkedIn as an alternative!</p>
                    </div>
                    <ContactForm />
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Scope Section */}
      <section id="future-scope" className="py-24 relative z-10 bg-background transition-colors">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">Future Scopes and Training</h2>
            <div className="w-16 h-1 bg-primary rounded-full mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Technology is evolving rapidly, and I believe in continuously upgrading my skills.
              In the coming future, I plan to dive deeper into <span className="text-primary font-semibold">Agentic AI</span>
              {" "}and <span className="text-primary font-semibold">Generative AI</span>.
              My focus will be on building intelligent, autonomous systems and leveraging modern AI to
              create real-world solutions that combine automation, creativity, and reasoning. Some directions are:
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
            <Card className="p-8 bg-background border border-border hover:border-primary/50 transition-colors group">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-3 group-hover:text-primary transition-colors tracking-tight">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-foreground text-sm font-semibold border border-border">1</span>
                AI Website Builder
              </h3>
              <p className="text-muted-foreground leading-relaxed pl-11">
                A platform where users can describe their idea in plain text and the AI will
                automatically generate a fully functional website with design, content, and deployment.
              </p>
            </Card>

            <Card className="p-8 bg-background border border-border hover:border-primary/50 transition-colors group">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-3 group-hover:text-primary transition-colors tracking-tight">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-foreground text-sm font-semibold border border-border">2</span>
                Test Case Generator
              </h3>
              <p className="text-muted-foreground leading-relaxed pl-11">
                An AI system that reads code or requirements and intelligently generates
                test cases to improve software quality and speed up the QA process.
              </p>
            </Card>

            <Card className="p-8 bg-background border border-border hover:border-primary/50 transition-colors group">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-3 group-hover:text-primary transition-colors tracking-tight">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-foreground text-sm font-semibold border border-border">3</span>
                AI-Powered Video Generator
              </h3>
              <p className="text-muted-foreground leading-relaxed pl-11">
                A tool that takes <span className="font-semibold text-foreground">Manim scripts</span> and
                automatically converts them into high-quality, animated educational videos.
              </p>
            </Card>

            <Card className="p-8 bg-background border border-border hover:border-primary/50 transition-colors group">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-3 group-hover:text-primary transition-colors tracking-tight">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-foreground text-sm font-semibold border border-border">4</span>
                AI Agent – Digital Twin
              </h3>
              <p className="text-muted-foreground leading-relaxed pl-11">
                A duplicate AI version of myself that can introduce me, talk about my skills,
                and answer questions — acting as my intelligent virtual representative.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-secondary/30 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="text-2xl font-bold text-foreground tracking-tighter">
              RAHIL.
            </div>
            <p className="text-muted-foreground font-medium text-center">
              © {new Date().getFullYear()} Rahil Alam | Nibras. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
