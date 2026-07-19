"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Galaxy from "@/components/Galaxy"
import SplashCursor from "@/components/SplashCursor"
import SystemLoader from "@/components/SystemLoader"
import Modal from "@/components/Modal"
import TextType from "@/components/TextType"
import DecryptedText from "@/components/DecryptedText"
import StarBorder from "@/components/StarBorder"
import LogoLoop from "@/components/LogoLoop"
import TiltedCard from "@/components/TiltedCard"
import BorderGlow from "@/components/BorderGlow"
import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiNextdotjs,
  SiFastapi,
  SiPytorch,
  SiReact,
  SiCplusplus,
  SiGooglecloud
} from "react-icons/si"
import { FaAws } from "react-icons/fa"

interface ProjectItem {
  year: string
  title: string
  subtitle: string
  description: string
  domain: "GovTech" | "AI/ML" | "SaaS" | "Systems"
  stack: string[]
  problem: string
  solution: string
  outcome: string
  liveUrl?: string
  githubUrl?: string
}

interface ExperienceItem {
  company: string
  role: string
  period: string
  description: string
  domain: "GovTech" | "AI/ML" | "SaaS" | "Systems"
  stack: string[]
  problem: string
  solution: string
  outcome: string
}

export default function Home() {
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState<string>("All")
  const [particlesActive, setParticlesActive] = useState(true)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<{
    title: string
    subtitle: string
    content: {
      problem: string
      solution: string
      outcome: string
      techStack: string[]
      liveUrl?: string
      githubUrl?: string
    }
  } | null>(null)

  // Skip loader on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLoading(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  // Experience Data
  const experiences: ExperienceItem[] = [
    {
      company: "Tecwick",
      role: "Co-founder",
      period: "2024 - Present",
      description: "Leading technical partnerships with the Centre for Good Governance to build public-sector AI grievance systems and hospital management infrastructures.",
      domain: "GovTech",
      stack: ["Gemini Models", "LangGraph", "Text2SQL", "FastAPI", "OCR/NER", "PostgreSQL"],
      problem: "Public sector grievance processing and hospital documentation are highly manual, prone to delay, and lack structured tracking.",
      solution: "Built natural language interfaces (Text2SQL) and OCR document parsing pipelines matching invoices with 92% accuracy, integrated into a multi-tenant enterprise hospital management system.",
      outcome: "Decreased manual invoice processing time by 65% and successfully onboarded systems supporting operations for municipal accounts."
    },
    {
      company: "Independent Contract Work",
      role: "AI/ML Engineer",
      period: "2023 - 2024",
      description: "Designed scalable search indexing, fine-tuned custom language models, and processed geospatial satellite imagery.",
      domain: "AI/ML",
      stack: ["Qwen-14B", "LoRA", "vLLM", "Pinecone", "Celery", "Redis", "FastAPI"],
      problem: "Processing bulk scientific article queries and scaling model inferencing cost-effectively.",
      solution: "Engineered high-throughput ETL vectorization pipelines with Celery + Redis, and fine-tuned Qwen-14B using LoRA on GCP vLLM endpoints.",
      outcome: "Cut semantic search latency by 45% while managing parallel data loads across 70,000+ scientific articles."
    }
  ]

  // Projects Data
  const projects: ProjectItem[] = [
    {
      year: "2024",
      title: "RTI Investigation Platform",
      subtitle: "AI-assisted research Workspace",
      description: "Extended Open WebUI into a project-centric platform for RTI activists featuring secure document drafting and automated workflows.",
      domain: "GovTech",
      stack: ["Next.js", "Claude API", "Python", "WebUI", "PostgreSQL"],
      problem: "Right to Information (RTI) activists spend weeks digging through unstructured compliance guidelines and drafting specific legal requests.",
      solution: "Integrated structured document generation templates with Claude, enabling autonomous research retrieval within shared project workspaces.",
      outcome: "Reduced average drafting time from 3 hours to 10 minutes while retaining 100% template compliance.",
      githubUrl: "https://github.com"
    },
    {
      year: "2024",
      title: "Custom 2.3M Parameter Transformer",
      subtitle: "Language Model from Scratch",
      description: "A lightweight language model incorporating RMSNorm, Rotary Positional Embeddings, and SwiGLU activation layers.",
      domain: "Systems",
      stack: ["PyTorch", "Python", "Transformers", "CUDA"],
      problem: "Traditional positional encodings and standard transformer norms are less efficient for training small models on localized datasets.",
      solution: "Implemented pre-normalization with RMSNorm, rotary attention offsets (RoPE), and SwiGLU activations to speed training convergence.",
      outcome: "Successfully trained on Tiny-Shakespeare, converging significantly faster than baseline Transformer models.",
      githubUrl: "https://github.com"
    },
    {
      year: "2023",
      title: "Medical LLM Fine-tuning",
      subtitle: "Parameter-efficient clinical task adaptions",
      description: "Fine-tuned LLaMA-2 7B on the HealthCareMagic database using QLoRA for question answering and note synthesis.",
      domain: "AI/ML",
      stack: ["LLaMA-2", "QLoRA", "Hugging Face", "PEFT"],
      problem: "General-purpose models fail to utilize exact medical terminology or accurately summarize clinical patient intakes.",
      solution: "Tuned LLaMA-2 7B weights with low-rank adaptation matrices (PEFT) on sanitized clinical QA datasets.",
      outcome: "Achieved specialized medical intake summarizations with zero hallucination of vital patient metrics."
    },
    {
      year: "2023",
      title: "Voice Terminal Interface",
      subtitle: "Interactive developer command shell",
      description: "Real-time speech-to-text-to-speech loop integrated inside a CLI shell for local desktop automation.",
      domain: "SaaS",
      stack: ["Python", "OpenAI Speech", "Subprocess", "Terminal"],
      problem: "Developers frequently break focus when pivoting to browser queries to automate shell scripts or look up API variables.",
      solution: "Built a background daemon listening to developer commands, piping voice through whisper API, and triggering context-aware shell adjustments.",
      outcome: "Streamlined terminal workflow and allowed multi-step scripting triggers with simple voice commands.",
      githubUrl: "https://github.com"
    }
  ]

  const categories = ["All", "GovTech", "AI/ML", "SaaS", "Systems"]

  // Filter logic
  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.domain === activeFilter)

  const filteredExperience = activeFilter === "All"
    ? experiences
    : experiences.filter(e => e.domain === activeFilter)

  // Framer Motion variant setups
  const fadeUpVariant = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.6 }
    }
  }


  return (
    <>
      {loading && <SystemLoader onComplete={() => setLoading(false)} />}
      
      <main className="min-h-screen bg-[#09090b] relative z-10 selection:bg-[#10b981] selection:text-black">
        {/* Interactive Fluid Splash Cursor */}
        {!reduceMotion && <SplashCursor RAINBOW_MODE={false} COLOR="#10b981" />}

        {/* Galaxy Canvas Background */}
        <div
          className="fixed inset-0 pointer-events-none z-0"
          style={{ opacity: particlesActive ? 0.15 : 0, transition: "opacity 0.5s ease" }}
        >
          <Galaxy
            mouseRepulsion={true}
            mouseInteraction={true}
            density={1.0}
            glowIntensity={1.0}
            twinkleIntensity={0.6}
            saturation={1.0}
            hueShift={0}
            transparent={true}
            speed={0.6}
            starSpeed={0.3}
            disableAnimation={!particlesActive}
            className="w-full h-full"
          />
        </div>

        {/* Floating Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 glass-nav">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#" className="font-bold text-lg text-white font-space tracking-tight hover:text-[#10b981] transition-colors cursor-pointer">
              Aryan P. Patel <span className="text-[#10b981]">/&gt;</span>
            </a>
            <div className="flex items-center gap-6 text-xs font-mono text-zinc-400">
              <a href="#work" className="hover:text-white transition-colors cursor-pointer">Work</a>
              <a href="#systems" className="hover:text-white transition-colors cursor-pointer">Systems</a>
              <a href="#toolkit" className="hover:text-white transition-colors cursor-pointer">Toolkit</a>
              <a href="mailto:paryan418@gmail.com" className="px-3 py-1.5 border border-zinc-800 rounded hover:border-[#10b981] hover:text-white transition-colors cursor-pointer">
                Contact
              </a>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-36 pb-20 px-6 max-w-5xl mx-auto">
          <motion.div
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
              <DecryptedText
                text="Available for AI/ML & Core Engineering roles"
                animateOn="view"
                speed={40}
                className="text-zinc-300"
                encryptedClassName="text-[#10b981]"
              />
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold text-white leading-tight font-space max-w-4xl tracking-tight">
              Building intelligent systems <br />
              <TextType
                text={["from LLMs to production.", "for public sector accounts.", "using agentic workflows."]}
                typingSpeed={70}
                pauseDuration={2000}
                showCursor={true}
                cursorCharacter="|"
                className="text-[#10b981] text-glow inline-block"
                cursorClassName="text-[#10b981]"
              />
            </h1>

            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
              Co-founder at Tecwick, architecting AI-native systems for government and enterprise. Focused on robust multi-agent orchestration, Text2SQL data routing, and the reliable infrastructure that makes complex AI products operational.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#work"
                className="px-5 py-2.5 bg-[#10b981] hover:bg-[#059669] text-black font-semibold rounded text-xs font-mono transition-all duration-300 active:scale-95 cursor-pointer"
              >
                Selected work
              </a>
              <a
                href="https://drive.google.com/file/d/1Gh4tk6VzbAn3lE4ODwV021ZVIKKK9-pH/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-zinc-800 hover:border-zinc-700 text-zinc-300 rounded text-xs font-mono transition-all duration-300 active:scale-95 cursor-pointer"
              >
                Download resume (PDF)
              </a>
            </div>

            {/* Coordinates Footer */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-8 border-t border-zinc-900 text-xs font-mono text-zinc-500">
              <div>HYDERABAD · IN — 17.38°N 78.48°E</div>
              <div className="hidden sm:block text-zinc-800">|</div>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                GITHUB
              </a>
              <div className="hidden sm:block text-zinc-800">|</div>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors cursor-pointer"
              >
                LINKEDIN
              </a>
            </div>
          </motion.div>
        </section>

        {/* Selected Work Section */}
        <section id="work" className="py-20 border-t border-zinc-900 bg-zinc-950/30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                  01 — Portfolio
                </span>
                <h2 className="text-3xl font-bold text-white font-space">
                  Selected Work
                </h2>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-3 py-1.5 rounded text-xs font-mono transition-colors cursor-pointer ${
                      activeFilter === cat
                        ? "bg-zinc-800 text-white border border-[#10b981]"
                        : "bg-zinc-900/50 text-zinc-400 border border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience / Work Stack */}
            <div className="space-y-6">
              {/* Show Experience blocks first if matching filters */}
              {filteredExperience.map((exp) => (
                <motion.div
                  key={exp.company}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  onClick={() =>
                    setSelectedCaseStudy({
                      title: `${exp.company} — ${exp.role}`,
                      subtitle: exp.period,
                      content: {
                        problem: exp.problem,
                        solution: exp.solution,
                        outcome: exp.outcome,
                        techStack: exp.stack,
                      },
                    })
                  }
                  className="bg-zinc-900/60 border border-zinc-800/80 p-6 sm:p-8 rounded-xl hover:border-zinc-700 hover:shadow-[0_0_30px_rgba(24,24,27,0.5)] transition-all duration-300 cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-[2px] h-0 bg-[#10b981] group-hover:h-full transition-all duration-300" />
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                        <span className="px-1.5 py-0.5 bg-zinc-800 border border-zinc-700 text-zinc-400 rounded text-[10px] font-mono">
                          {exp.domain}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white font-space group-hover:text-[#10b981] transition-colors">
                        {exp.company}
                      </h3>
                      <p className="text-sm font-mono text-zinc-400 mb-4">{exp.role}</p>
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
                        {exp.description}
                      </p>
                    </div>
                    <div className="flex items-center text-xs font-mono text-[#10b981] gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
                      View Case Study
                      <span>-&gt;</span>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Show Projects */}
              {filteredProjects.map((proj) => (
                <motion.div
                  key={proj.title}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  onClick={() =>
                    setSelectedCaseStudy({
                      title: proj.title,
                      subtitle: proj.subtitle,
                      content: {
                        problem: proj.problem,
                        solution: proj.solution,
                        outcome: proj.outcome,
                        techStack: proj.stack,
                        githubUrl: proj.githubUrl,
                      },
                    })
                  }
                  className="bg-zinc-900/60 border border-zinc-800/80 p-6 sm:p-8 rounded-xl hover:border-zinc-700 hover:shadow-[0_0_30px_rgba(24,24,27,0.5)] transition-all duration-300 cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-[2px] h-0 bg-[#10b981] group-hover:h-full transition-all duration-300" />
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-mono text-zinc-500">{proj.year}</span>
                        <span className="px-1.5 py-0.5 bg-zinc-800 border border-zinc-700 text-zinc-400 rounded text-[10px] font-mono">
                          {proj.domain}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white font-space group-hover:text-[#10b981] transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm font-mono text-zinc-400 mb-4">{proj.subtitle}</p>
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
                        {proj.description}
                      </p>
                    </div>
                    <div className="flex items-center text-xs font-mono text-[#10b981] gap-1 shrink-0 group-hover:translate-x-1 transition-transform">
                      View Case Study
                      <span>-&gt;</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Systems Thinking Section */}
        <section id="systems" className="py-20 border-t border-zinc-900">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-12">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                02 — Core Principles
              </span>
              <h2 className="text-3xl font-bold text-white font-space">
                Systems Thinking
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TiltedCard
                altText="Constraints First"
                captionText="Principle 01"
                containerHeight="280px"
                containerWidth="100%"
                imageHeight="280px"
                imageWidth="100%"
                rotateAmplitude={12}
                scaleOnHover={1.03}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
                className="h-full w-full"
                overlayContent={
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="150 80 50"
                    backgroundColor="#09090b"
                    borderRadius={16}
                    glowRadius={40}
                    glowIntensity={1.0}
                    coneSpread={25}
                    animated={true}
                    colors={['#10b981', '#34d399', '#059669']}
                    className="w-full h-full"
                  >
                    <div className="p-6 h-full flex flex-col justify-between items-start text-left select-none pointer-events-none">
                      <div className="w-8 h-8 rounded-lg bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center text-xs font-mono text-[#10b981]">
                        01
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white font-space mb-2">Constraints First</h3>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Design within the limits of public networks and compute allocations. Build models optimized for performance within finite hardware restrictions.
                        </p>
                      </div>
                    </div>
                  </BorderGlow>
                }
              />

              <TiltedCard
                altText="Boring Infrastructure"
                captionText="Principle 02"
                containerHeight="280px"
                containerWidth="100%"
                imageHeight="280px"
                imageWidth="100%"
                rotateAmplitude={12}
                scaleOnHover={1.03}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
                className="h-full w-full"
                overlayContent={
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="150 80 50"
                    backgroundColor="#09090b"
                    borderRadius={16}
                    glowRadius={40}
                    glowIntensity={1.0}
                    coneSpread={25}
                    animated={true}
                    colors={['#10b981', '#34d399', '#059669']}
                    className="w-full h-full"
                  >
                    <div className="p-6 h-full flex flex-col justify-between items-start text-left select-none pointer-events-none">
                      <div className="w-8 h-8 rounded-lg bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center text-xs font-mono text-[#10b981]">
                        02
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white font-space mb-2">Boring Infrastructure</h3>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Pick stable database layers, standard message brokers, and verified container frameworks. Keep complexity restricted to logic models.
                        </p>
                      </div>
                    </div>
                  </BorderGlow>
                }
              />

              <TiltedCard
                altText="Resilient Pipelines"
                captionText="Principle 03"
                containerHeight="280px"
                containerWidth="100%"
                imageHeight="280px"
                imageWidth="100%"
                rotateAmplitude={12}
                scaleOnHover={1.03}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={true}
                className="h-full w-full"
                overlayContent={
                  <BorderGlow
                    edgeSensitivity={30}
                    glowColor="150 80 50"
                    backgroundColor="#09090b"
                    borderRadius={16}
                    glowRadius={40}
                    glowIntensity={1.0}
                    coneSpread={25}
                    animated={true}
                    colors={['#10b981', '#34d399', '#059669']}
                    className="w-full h-full"
                  >
                    <div className="p-6 h-full flex flex-col justify-between items-start text-left select-none pointer-events-none">
                      <div className="w-8 h-8 rounded-lg bg-zinc-800/80 border border-zinc-700/50 flex items-center justify-center text-xs font-mono text-[#10b981]">
                        03
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white font-space mb-2">Resilient Pipelines</h3>
                        <p className="text-zinc-400 text-xs leading-relaxed">
                          Build agentic workflows with clean verification loops. Fall back gracefully from advanced LLMs to local fine-tunes to preserve operations.
                        </p>
                      </div>
                    </div>
                  </BorderGlow>
                }
              />
            </div>
          </div>
        </section>

        {/* Toolkit Section */}
        <section id="toolkit" className="py-20 border-t border-zinc-900 bg-zinc-950/30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-12">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block mb-1">
                03 — Abilities
              </span>
              <h2 className="text-3xl font-bold text-white font-space mb-8">
                Technical Toolkit
              </h2>

              {/* Infinite Logo Loop */}
              <div className="mb-12 py-4 border-y border-zinc-900/60 overflow-hidden relative">
                <LogoLoop
                  logos={[
                    { node: <SiPython />, title: "Python" },
                    { node: <SiTypescript />, title: "TypeScript" },
                    { node: <SiJavascript />, title: "JavaScript" },
                    { node: <SiCplusplus />, title: "C++" },
                    { node: <SiReact />, title: "React" },
                    { node: <SiNextdotjs />, title: "Next.js" },
                    { node: <SiFastapi />, title: "FastAPI" },
                    { node: <SiPytorch />, title: "PyTorch" },
                    { node: <SiDocker />, title: "Docker" },
                    { node: <SiPostgresql />, title: "PostgreSQL" },
                    { node: <SiGit />, title: "Git" },
                    { node: <SiGooglecloud />, title: "GCP" },
                    { node: <FaAws />, title: "AWS" }
                  ]}
                  speed={80}
                  direction="left"
                  logoHeight={32}
                  gap={50}
                  fadeOut={true}
                  scaleOnHover={true}
                  ariaLabel="Technical Stack Logos"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <BorderGlow
                edgeSensitivity={30}
                glowColor="150 80 50"
                backgroundColor="#09090b"
                borderRadius={16}
                glowRadius={40}
                glowIntensity={1.0}
                coneSpread={25}
                animated={true}
                colors={['#10b981', '#34d399', '#059669']}
                className="w-full h-full"
              >
                <div className="p-6">
                  <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
                    Languages
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-300 font-mono">
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Python</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">TypeScript</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">JavaScript</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">SQL</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">C++</li>
                  </ul>
                </div>
              </BorderGlow>

              <BorderGlow
                edgeSensitivity={30}
                glowColor="150 80 50"
                backgroundColor="#09090b"
                borderRadius={16}
                glowRadius={40}
                glowIntensity={1.0}
                coneSpread={25}
                animated={true}
                colors={['#10b981', '#34d399', '#059669']}
                className="w-full h-full"
              >
                <div className="p-6">
                  <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
                    Frameworks
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-300 font-mono">
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Next.js</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">FastAPI</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">PyTorch</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Express.js</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">React</li>
                  </ul>
                </div>
              </BorderGlow>

              <BorderGlow
                edgeSensitivity={30}
                glowColor="150 80 50"
                backgroundColor="#09090b"
                borderRadius={16}
                glowRadius={40}
                glowIntensity={1.0}
                coneSpread={25}
                animated={true}
                colors={['#10b981', '#34d399', '#059669']}
                className="w-full h-full"
              >
                <div className="p-6">
                  <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
                    AI & Workflow
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-300 font-mono">
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">LangGraph</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Hugging Face (PEFT)</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">vLLM</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Pinecone / VectorDBs</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Celery / Redis</li>
                  </ul>
                </div>
              </BorderGlow>

              <BorderGlow
                edgeSensitivity={30}
                glowColor="150 80 50"
                backgroundColor="#09090b"
                borderRadius={16}
                glowRadius={40}
                glowIntensity={1.0}
                coneSpread={25}
                animated={true}
                colors={['#10b981', '#34d399', '#059669']}
                className="w-full h-full"
              >
                <div className="p-6">
                  <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">
                    Infrastructure
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-300 font-mono">
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">GCP / AWS</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Docker</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">PostgreSQL</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Linux Shell</li>
                    <li className="border border-zinc-800/60 rounded px-3 py-1.5 bg-zinc-900/10 text-zinc-300 font-mono transition-all duration-300 hover:border-[#10b981] hover:text-white hover:-translate-y-1 hover:bg-[#10b981]/5 cursor-pointer">Git / CI/CD</li>
                  </ul>
                </div>
              </BorderGlow>
            </div>

            <BorderGlow
              edgeSensitivity={30}
              glowColor="150 80 50"
              backgroundColor="#09090b"
              borderRadius={12}
              glowRadius={40}
              glowIntensity={1.0}
              coneSpread={25}
              animated={true}
              colors={['#10b981', '#34d399', '#059669']}
              className="mt-12 w-full"
            >
              <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="text-xs font-mono text-zinc-300">
                  <span className="text-[#10b981] font-semibold">CURRENTLY:</span> Co-founder at <span className="text-white font-semibold">Tecwick</span> building systems in <span className="text-white">Hyderabad</span>.
                </div>
                <div className="text-xs font-mono text-zinc-300">
                  <span className="text-[#10b981] font-semibold">Ranked 1st</span> in Pattern Recognition (out of 5k+) · <span className="text-[#10b981] font-semibold">Top 2%</span> in Deep Learning
                </div>
              </div>
            </BorderGlow>
          </div>
        </section>

        <section id="contact" className="py-24 border-t border-zinc-900 bg-zinc-950/10 px-6">
          <div className="max-w-3xl mx-auto">
            <BorderGlow
              edgeSensitivity={30}
              glowColor="150 80 50"
              backgroundColor="#09090b"
              borderRadius={24}
              glowRadius={50}
              glowIntensity={1.2}
              coneSpread={30}
              animated={true}
              colors={['#10b981', '#34d399', '#059669']}
              className="w-full"
            >
              <div className="py-16 px-8 text-center space-y-6">
                <span className="text-xs font-mono text-[#10b981] uppercase tracking-wider block">
                  Worth Solving?
                </span>
                <h2 className="text-4xl md:text-5xl font-bold text-white font-space">
                  Start a Conversation.
                </h2>
                <p className="text-zinc-400 text-sm max-w-md mx-auto leading-relaxed">
                  If you are looking to integrate LLMs, build reliable retrieval architectures, or design multi-agent production pipelines, reach out.
                </p>
                <div className="pt-4">
                  <a
                    href="mailto:paryan418@gmail.com"
                    className="px-8 py-3 bg-[#10b981] hover:bg-[#059669] text-black font-semibold rounded text-sm font-mono inline-block shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.5)] transition-all cursor-pointer duration-300"
                  >
                    paryan418@gmail.com
                  </a>
                </div>
              </div>
            </BorderGlow>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-zinc-900 text-center text-xs font-mono text-zinc-600">
          <p>© 2026 Aryan P. Patel. Systems Architecture Portfolio.</p>
        </footer>

        {/* Floating Comfort Settings Button (Gear) */}
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-[#10b981] transition-colors shadow-lg cursor-pointer"
            aria-label="Display Settings"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>

          {/* Settings Panel Popover */}
          {settingsOpen && (
            <div className="absolute bottom-12 right-0 bg-zinc-900 border border-zinc-800 rounded-xl p-4 w-60 shadow-xl space-y-4 font-mono text-xs">
              <div className="font-semibold text-white border-b border-zinc-800 pb-2">
                COMFORT SETTINGS
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Galaxy Field</span>
                <button
                  onClick={() => setParticlesActive(!particlesActive)}
                  className={`w-10 h-5 rounded-full relative transition-colors ${
                    particlesActive ? "bg-[#10b981]" : "bg-zinc-800"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-black transition-transform ${
                      particlesActive ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-zinc-400">Reduce Motion</span>
                <button
                  onClick={() => setReduceMotion(!reduceMotion)}
                  className={`w-10 h-5 rounded-full relative transition-colors ${
                    reduceMotion ? "bg-[#10b981]" : "bg-zinc-800"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-black transition-transform ${
                      reduceMotion ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Case Study Modals */}
        <Modal
          isOpen={selectedCaseStudy !== null}
          onClose={() => setSelectedCaseStudy(null)}
          title={selectedCaseStudy?.title || ""}
          subtitle={selectedCaseStudy?.subtitle || ""}
          content={
            selectedCaseStudy?.content || {
              problem: "",
              solution: "",
              outcome: "",
              techStack: [],
            }
          }
        />
      </main>
    </>
  )
}
