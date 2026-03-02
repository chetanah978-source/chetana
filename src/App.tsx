import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Target, 
  Users, 
  Mail, 
  Linkedin, 
  ExternalLink, 
  Github, 
  Award, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Search,
  Cpu,
  TrendingUp,
  FileText
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  problem: string;
  whyItMatters: string;
  approach: string;
  techStack: string[];
  results: string[];
  demoLink?: string;
  githubLink?: string;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

interface SkillCategory {
  category: string;
  skills: string[];
}

// --- Data ---
const projects: Project[] = [
  {
    title: "Employee Retention Analytics Engine",
    problem: "High attrition rates in mid-sized organizations often stem from invisible dissatisfaction drivers that traditional HR misses.",
    whyItMatters: "Replacing a single employee costs 1.5x–2x their annual salary. Identifying churn risks early is a direct bottom-line optimization.",
    approach: "Designed a structured survey framework to capture employee sentiment. Used Advanced Excel for regression analysis to identify the top 3 drivers of turnover.",
    techStack: ["Advanced Excel", "Business Analytics", "Data Visualization", "Market Research"],
    results: [
      "Identified 'Career Growth Path' as the #1 retention driver over compensation.",
      "Proposed a 4-step engagement strategy projected to reduce churn by 15%.",
      "Delivered a dynamic dashboard for HR to track sentiment trends monthly."
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    title: "Omni-Channel College Fest Growth Campaign",
    problem: "Low student engagement and fragmented communication channels led to poor attendance in previous years.",
    whyItMatters: "Event success depends on 'Critical Mass'—without 100+ active participants, the ROI for sponsors and student value drops significantly.",
    approach: "Executed a multi-channel promotion strategy (Social Media + Direct Outreach). Managed logistics and cross-functional team coordination to ensure a seamless attendee journey.",
    techStack: ["Social Media Marketing", "Campaign Coordination", "Event Management", "Prompt Engineering (AI Content)"],
    results: [
      "Achieved 100+ verified participants within a 2-week promotion window.",
      "Increased event visibility by 40% compared to previous year's baseline.",
      "Zero logistical delays during the 8-hour execution phase."
    ],
    demoLink: "#",
    githubLink: "#"
  }
];

const experiences: Experience[] = [
  {
    role: "Academic Internship Project",
    company: "Employee Retention Strategies",
    period: "2024 - 2025",
    bullets: [
      "Engineered data-driven retention models by analyzing employee satisfaction datasets.",
      "Translated complex survey data into actionable executive reports using Advanced Excel.",
      "Recommended strategic engagement initiatives that directly addressed identified churn triggers.",
      "Presented findings to academic leads, emphasizing ROI-focused HR interventions."
    ]
  },
  {
    role: "Marketing Lead (Project)",
    company: "College Fest Promotion",
    period: "2024",
    bullets: [
      "Owned the end-to-end marketing lifecycle for a 100+ attendee campus event.",
      "Optimized promotional outreach using social media segmentation and direct student engagement.",
      "Coordinated cross-functional teams (Logistics, Creative, PR) to maintain brand consistency.",
      "Analyzed post-event participation metrics to refine future outreach strategies."
    ]
  }
];

const skillCategories: SkillCategory[] = [
  {
    category: "Marketing & Strategy",
    skills: ["Digital Marketing", "Market Research", "Customer Retention", "Social Media Strategy", "Campaign Management"]
  },
  {
    category: "Analytics & Tools",
    skills: ["Business Analytics", "Advanced Excel (VLOOKUP, Pivot Tables)", "Data Reporting", "Tally", "Market Analysis"]
  },
  {
    category: "Emerging Tech",
    skills: ["AI Prompt Engineering", "Marketing Automation", "Data Visualization", "Basic Computer Applications"]
  }
];

const certifications = [
  "Digital Marketing Certification",
  "Business Analytics Certification",
  "AI & Prompt Engineering Certification",
  "Microsoft Excel & Advanced Excel Certification"
];

// --- Components ---

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl mb-2">{children}</h2>
    {subtitle && <p className="text-zinc-500 text-lg max-w-2xl">{subtitle}</p>}
    <div className="h-1 w-20 bg-zinc-900 mt-4" />
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-zinc-900 selection:bg-zinc-900 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-xl tracking-tighter">CHETANA.H</span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-500">
            <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
            <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-zinc-900 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-zinc-900 transition-colors">Skills</a>
          </div>
          <a 
            href="mailto:chetanah@gmail.com" 
            className="bg-zinc-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-zinc-100 text-zinc-600 text-xs font-bold tracking-widest uppercase mb-6">
              Marketing & Analytics Strategist
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
              Turning Data Into <span className="text-zinc-400">Brand Growth</span> & Retention.
            </h1>
            <p className="text-xl text-zinc-600 mb-10 leading-relaxed">
              BBA/BCA student specializing in bridging the gap between business analytics and high-impact marketing campaigns. I build systems that acquire customers and strategies that keep them.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects" 
                className="flex items-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-xl font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                View Projects <ArrowRight size={18} />
              </a>
              <a 
                href="#" 
                className="flex items-center gap-2 border border-zinc-200 bg-white px-8 py-4 rounded-xl font-semibold hover:bg-zinc-50 transition-all"
              >
                Download Resume <FileText size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading subtitle="Strategic positioning at the intersection of BBA & BCA.">
                The Professional Summary
              </SectionHeading>
              <div className="space-y-6 text-lg text-zinc-600 leading-relaxed">
                <p>
                  I am a performance-driven student with a dual focus on Business Administration and Computer Applications. My goal is to leverage data analytics to drive marketing efficiency.
                </p>
                <p>
                  With a 7.83 CGPA and certifications in Business Analytics and Digital Marketing, I specialize in identifying market trends, optimizing customer retention, and executing multi-channel promotional campaigns.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Target className="text-zinc-400" size={24} /> Core Strengths
              </h3>
              <ul className="space-y-4">
                {[
                  { title: "Data-Driven Reporting", desc: "Translating raw Excel data into actionable marketing insights." },
                  { title: "Retention Analysis", desc: "Identifying churn drivers through structured survey methodologies." },
                  { title: "Campaign Coordination", desc: "Managing cross-functional teams for event-based marketing." },
                  { title: "AI Integration", desc: "Using Prompt Engineering to scale content and research workflows." }
                ].map((strength, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1">
                      <CheckCircle2 className="text-zinc-900" size={18} />
                    </div>
                    <div>
                      <span className="font-bold block text-zinc-900">{strength.title}</span>
                      <span className="text-zinc-500 text-sm">{strength.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Proof of work through structured case studies.">
            Featured Projects
          </SectionHeading>
          
          <div className="grid gap-12">
            {projects.map((project, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group grid lg:grid-cols-12 gap-8 bg-white border border-zinc-100 rounded-[2rem] overflow-hidden hover:shadow-xl hover:border-zinc-200 transition-all duration-500"
              >
                <div className="lg:col-span-5 bg-zinc-100 p-12 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                    {idx === 0 ? <BarChart3 size={200} /> : <Users size={200} />}
                  </div>
                  <h3 className="text-3xl font-bold mb-4 relative z-10">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 relative z-10">
                    {project.techStack.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-white rounded-full text-xs font-bold text-zinc-600 border border-zinc-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="lg:col-span-7 p-12">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">The Problem</h4>
                      <p className="text-zinc-600 text-sm leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Why It Matters</h4>
                      <p className="text-zinc-600 text-sm leading-relaxed">{project.whyItMatters}</p>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Approach</h4>
                      <p className="text-zinc-600 text-sm leading-relaxed mb-6">{project.approach}</p>
                      
                      <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-2">Impact & Metrics</h4>
                      <ul className="space-y-2">
                        {project.results.map((res, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-zinc-800 font-medium">
                            <TrendingUp size={16} className="mt-0.5 text-zinc-400" />
                            {res}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="mt-10 flex gap-4">
                    <a href={project.demoLink} className="flex items-center gap-2 text-sm font-bold hover:underline">
                      View Case Study <ExternalLink size={14} />
                    </a>
                    <a href={project.githubLink} className="flex items-center gap-2 text-sm font-bold hover:underline">
                      Documentation <Github size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 px-6 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-2">Professional Experience</h2>
            <div className="h-1 w-20 bg-white mt-4" />
          </div>

          <div className="space-y-16">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l border-zinc-700"
              >
                <div className="absolute w-4 h-4 bg-white rounded-full -left-[8.5px] top-1" />
                <div className="flex flex-wrap justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold">{exp.role}</h3>
                    <p className="text-zinc-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{exp.period}</span>
                </div>
                <ul className="grid md:grid-cols-2 gap-4">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-zinc-300 leading-relaxed">
                      <span className="text-zinc-500 mt-1">•</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="A specialized toolkit for modern marketing and business operations.">
            Technical Stack
          </SectionHeading>
          
          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((cat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl border border-zinc-100 bg-white hover:border-zinc-200 transition-all"
              >
                <div className="mb-6">
                  {idx === 0 && <Target className="text-zinc-400 mb-4" size={32} />}
                  {idx === 1 && <Database className="text-zinc-400 mb-4" size={32} />}
                  {idx === 2 && <Cpu className="text-zinc-400 mb-4" size={32} />}
                  <h3 className="text-xl font-bold">{cat.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-zinc-50 rounded-lg text-sm font-medium text-zinc-600 border border-zinc-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Verified expertise in core marketing and analytics domains.">
            Certifications & Recognition
          </SectionHeading>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl border border-zinc-100 flex items-center gap-4 shadow-sm"
              >
                <div className="bg-zinc-900 p-2 rounded-lg text-white">
                  <Award size={20} />
                </div>
                <span className="font-bold text-sm leading-tight text-zinc-800">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to scale your <span className="text-zinc-400 italic">marketing impact?</span></h2>
            <p className="text-xl text-zinc-600 mb-12">
              I am currently seeking a Marketing Internship where I can apply my analytical skills to drive brand growth and customer engagement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="mailto:chetanah@gmail.com" 
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-zinc-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-all"
              >
                <Mail size={20} /> chetanah@gmail.com
              </a>
              <a 
                href="https://linkedin.com/in/chetanah" 
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 border border-zinc-200 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-zinc-50 transition-all"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer / SEO Bio */}
      <footer className="py-20 px-6 border-t border-zinc-100 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">SEO Bio / Professional Summary</h4>
              <p className="text-sm text-zinc-500 leading-relaxed max-w-xl">
                Chetana Hebballi is a high-potential BBA/BCA student and marketing strategist based in Dharwad, Karnataka. Specializing in the intersection of digital marketing and business analytics, Chetana leverages Advanced Excel, AI prompt engineering, and market research to drive customer retention and brand growth. With a proven track record in organizing large-scale college events and conducting deep-dive employee retention analysis, she is an expert in translating data into actionable business outcomes. Certified in Digital Marketing and Business Analytics, Chetana is seeking a Marketing Internship to support performance-driven brands. Her technical stack includes Tally, Social Media Marketing, and data-driven reporting, making her a versatile asset for growth-focused teams.
              </p>
            </div>
            <div className="md:text-right">
              <p className="text-sm font-bold mb-2">© 2026 Chetana Hebballi</p>
              <p className="text-xs text-zinc-400">Built with React, Tailwind CSS, and Motion.</p>
            </div>
          </div>
          
          {/* Portfolio Strength Suggestions (Hidden from main view, but in code for reference) */}
          <div className="mt-20 pt-10 border-t border-zinc-50">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-300 mb-6">Suggestions to Make This Portfolio 10x Stronger</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-xs text-zinc-400">
              <div>
                <span className="font-bold block text-zinc-500 mb-2">Missing Proof Signals</span>
                <p>Add screenshots of Excel dashboards, event photos, or a link to a published LinkedIn article on retention.</p>
              </div>
              <div>
                <span className="font-bold block text-zinc-500 mb-2">What to Remove</span>
                <p>Generic phrases like "passionate about marketing." Let the metrics (100+ participants, 15% churn reduction) speak.</p>
              </div>
              <div>
                <span className="font-bold block text-zinc-500 mb-2">What to Add</span>
                <p>A "Live Metrics" dashboard using a mock dataset to show real-time visualization skills in Excel/PowerBI.</p>
              </div>
              <div>
                <span className="font-bold block text-zinc-500 mb-2">Advanced Differentiators</span>
                <p>A blog section discussing "AI in Marketing" to prove your Prompt Engineering certification is practical.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
