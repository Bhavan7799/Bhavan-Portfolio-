import { motion, useInView, AnimatePresence } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ArrowRight, Check, ExternalLink, Sparkles } from "lucide-react";
import WordsPullUp from "./components/WordsPullUp";
import WordsPullUpMultiStyle from "./components/WordsPullUpMultiStyle";
import VideoIcon from "./components/VideoIcon";
import AnimatedLetter from "./components/AnimatedLetter";
import SectionDivider from "./components/SectionDivider";
import FloatingNav from "./components/FloatingNav";
import HlsVideo from "./components/HlsVideo";
import LoadingScreen from "./components/LoadingScreen";

const ASSETS = {
  VIDEO_1: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260302_085640_276ea93b-d7da-4418-a09b-2aa5b490e838.mp4",
  VIDEO_2: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4",
  VIDEO_3: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4",
  VIDEO_HUMAN: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_090051_64ea5059-da6b-492b-a171-aa7ecc767dc3.mp4",
  VIDEO_AI: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260424_093237_ff0ddc63-c068-4e29-96da-fdd0e40af133.mp4",
  HLS_STREAM: "https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8",
  HLS_CAPABILITIES: "https://stream.mux.com/s8pMcOvMQXc4GD6AX4e1o01xFogFxipmuKltNfSYza0200.m3u8"
};

const EXPERIENCE = [
  {
    title: "UI/UX Team Lead & Graphic Designer",
    company: "Ampleton Power Solutions Pvt. Ltd.",
    link: "https://www.ampleton.in/",
    duration: "Oct 2025 – Present | Hyderabad",
    skills: ["Figma", "Design Systems", "Product Strategy", "Management"],
    points: [
      "Led end-to-end UI/UX for CRM, EV charging app, Solar Matrix, and HRMS",
      "Built Figma design systems; produced marketing collateral for EV and solar campaigns",
      "Designer-to-developer handoff across all platforms"
    ]
  },
  {
    title: "Product & UI/UX Team Lead",
    company: "KDigital Technologies",
    link: "https://kdigital.ai/",
    duration: "Sep 2024 – Sep 2025 | Hyderabad",
    skills: ["Team Leadership", "UI/UX", "CRM/LMS Design"],
    points: [
      "Designed CRM, LMS, HRMS, RMS mobile and web apps end-to-end",
      "Led design team, coordinated with devs for pixel-perfect implementation",
      "Produced marketing posters, flyers, and product pitch collateral"
    ]
  },
  {
    title: "UI/UX Designer Intern",
    company: "Digital Edify",
    link: "https://www.digitaledify.ai/",
    duration: "Jun 2024 – Aug 2024 | Hyderabad",
    skills: ["User Flows", "Wireframing", "High-Fidelity UI"],
    points: [
      "Designed CRM platform and client websites — user flows, wireframes, high-fidelity screens"
    ]
  }
];

const PROJECTS = [
  {
    title: "Your creative canvas.",
    tag: "Motion / Showreel",
    video: ASSETS.VIDEO_3,
    type: "video"
  },
  {
    title: "HIRAVA HRMS Admin",
    link: "https://www.figma.com/proto/gyiSVlTLj0bp9GHG5l5aXE/HIRAVA-HRMS-Admin?node-id=1-49564&starting-point-node-id=1%3A50152",
    tag: "HRMS · Figma",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
    desc: "Full HRMS admin panel — role-based dashboards, payroll, attendance, and employee management.",
    skills: ["HR Tech", "Admin UX", "Design System"],
    type: "card"
  },
  {
    title: "KDigital CRM",
    link: "https://www.figma.com/proto/wTXHbJrgvQloHL5OEx1YdF/KDigital-CRM?node-id=7-1148",
    tag: "CRM · Figma",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    desc: "End-to-end CRM platform — lead management, pipeline tracking, multi-role dashboards.",
    type: "card"
  },
  {
    title: "Ambient Living",
    link: "https://www.figma.com/proto/nXIhl3uSSPxhSyxEvHwDo2/Ambient-living?node-id=55-725",
    tag: "E-Commerce · Figma",
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=2042&auto=format&fit=crop",
    desc: "Premium lifestyle e-commerce — product discovery, refined UI, seamless checkout flow.",
    type: "card"
  },
  {
    title: "Designer Portfolio (Figma)",
    link: "https://www.figma.com/design/ANgn0WM19A3Wtp8LhihIoS/Designer-Portfolio?node-id=0-1",
    tag: "Portfolio · Figma",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=2080&auto=format&fit=crop",
    desc: "Portfolio design exploration in Figma — layout systems, typography, visual identity.",
    type: "card"
  },
  {
    title: "SkillCapital Platform",
    link: "https://www.skillcapital.ai/",
    tag: "EdTech · Live",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop",
    desc: "UI/UX contribution to SkillCapital — an AI-powered career skilling platform.",
    type: "card"
  },
  {
    title: "Loam & Root",
    link: "https://www.loamandroot.com/",
    tag: "D2C · Live",
    image: "https://images.unsplash.com/photo-1466781783364-328594248558?q=80&w=2071&auto=format&fit=crop",
    desc: "Web presence and e-commerce UX for a premium plant and lifestyle brand.",
    type: "card"
  },
  {
    title: "DigitaLync",
    link: "https://digitallync.ai/",
    tag: "SaaS · Live",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    desc: "Digital transformation platform — UX strategy and product design contribution.",
    type: "card"
  }
];

const SKILLS = {
  design: ["Product Design", "UI/UX Design", "Wireframing & Prototyping", "Design Systems", "Developer Handoff", "Information Architecture", "Dashboard & Data UX", "User Journey Mapping", "Heuristic Evaluation", "Responsive & Mobile UX", "Visual & Brand Design", "Client Presentations"],
  tools: ["Figma", "FigJam", "Adobe Illustrator", "Figma Make", "Claude", "ChatGPT", "Bolt", "Lovable", "Replit", "PowerPoint", "Google Docs", "Excel"]
};

function BlurIn({ children, delay = 0, duration = 0.6 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
      animate={isInView ? { opacity: 1, filter: "blur(0px)", y: 0 } : {}}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SplitText({ text, className }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const words = text.split(" ");

  return (
    <div ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mr-[0.2em]"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-black overflow-x-hidden min-h-screen">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.5s ease-out" }}>
        <FloatingNav />
        
        {/* SECTION 1 - HERO */}
        <section className="h-screen p-4 md:p-6 w-full">
          <div className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden relative group font-sans">
            <video
              src={ASSETS.VIDEO_2}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 noise-overlay pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
            
            <div className="absolute top-0 left-0 right-0 flex justify-center pt-0 px-6 z-20 overflow-hidden">
              <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-3 md:px-8 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14 shadow-2xl">
                {["Work", "Experience", "Projects", "Skills", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-[10px] sm:text-xs md:text-sm tracking-widest uppercase transition-colors duration-200"
                    style={{ color: "rgba(225, 224, 204, 0.8)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#E1E0CC")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(225, 224, 204, 0.8)")}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 z-10 grid grid-cols-12 gap-8 items-end">
              <div className="col-span-12 lg:col-span-8">
                <WordsPullUp
                  text="Bhavan"
                  showAsterisk
                  className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]"
                />
              </div>
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 items-start lg:mb-4">
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="text-primary/70 text-sm sm:text-base md:text-lg leading-[1.2] max-w-sm"
                >
                  Product & UI/UX Designer — building digital experiences from Hyderabad, India.
                </motion.p>
                <motion.a
                  href="#work"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-center gap-2 bg-primary text-black rounded-full px-6 py-3 font-medium text-sm sm:text-base transition-all duration-300 hover:gap-4"
                >
                  View Work
                  <div className="bg-black rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <ArrowRight className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </motion.a>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* SECTION 2 - ABOUT */}
        <section id="experience" className="bg-black py-24 px-6">
          <div className="max-w-6xl mx-auto bg-[#101010] rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary text-[10px] sm:text-xs tracking-[0.3em] uppercase block mb-12"
            >
              Product Designer
            </motion.span>
            
            <WordsPullUpMultiStyle
              segments={[
                { text: "I'm Bhavan Mummidi,", className: "font-normal" },
                { text: "a product designer", className: "italic font-serif text-primary" },
                { text: "turning complex problems into clean, intuitive digital experiences.", className: "font-normal" },
              ]}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[0.95] sm:leading-[0.9] max-w-5xl !justify-start"
            />

            <div className="mt-12 flex flex-wrap items-center gap-4 text-2xl md:text-3xl lg:text-4xl font-medium">
              <span className="text-[#DEDBC8]/60">I design with</span>
              <VideoIcon src={ASSETS.VIDEO_HUMAN} size={110} />
              <span className="text-[#E1E0CC]">humans</span>
              <span className="text-primary/30">+</span>
              <VideoIcon src={ASSETS.VIDEO_AI} size={110} />
              <span className="text-[#E1E0CC]">AI</span>
            </div>

            <div className="mt-20 max-w-5xl">
              <AnimatedLetter
                text="Focused on simplifying complex systems into clear, usable experiences. Over the past two years, I’ve worked across domains like CRM, LMS, HRMS, EV, and solar platforms, handling the full design process from research and wireframing to high-fidelity UI, design systems, and developer handoff. I combine strong UX thinking with clean, functional UI, along with graphic design skills that help me create visually consistent and engaging interfaces. I’m comfortable working on data-heavy, workflow-driven products and use AI tools daily to explore ideas faster, streamline workflows, and improve design efficiency while staying focused on solving real user problems."
                className="text-[#DEDBC8] text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed font-light"
              />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* SECTION 3 - EXPERIENCE */}
        <section className="bg-black py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <WordsPullUp
              text="Where I've worked."
              className="text-4xl md:text-6xl font-medium text-[#E1E0CC] mb-16"
            />

            <div className="relative border-l border-white/10 pl-8 ml-4 md:ml-0 flex flex-col gap-12">
              {EXPERIENCE.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ x: 40, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="bg-[#101010] p-8 rounded-2xl border border-white/5 relative group"
                >
                  <div className="absolute -left-[41px] top-10 w-4 h-4 rounded-full bg-black border-2 border-primary z-10 group-hover:scale-125 transition-transform" />
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-primary hover:text-[#5ed29c] transition-colors flex items-center gap-2 text-lg"
                      >
                        {exp.company}
                        <ExternalLink size={16} />
                      </a>
                    </div>
                    <div className="text-right flex flex-col items-start md:items-end">
                      <span className="text-gray-400 text-sm">{exp.duration}</span>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {exp.skills.map((skill) => (
                          <span key={skill} className="bg-[#212121] text-primary/70 text-[10px] px-2 py-1 rounded-full border border-white/5 uppercase tracking-wider">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-4">
                    {exp.points.map((point, j) => (
                      <li key={j} className="flex gap-4 text-gray-400 text-sm md:text-base">
                        <div className="mt-1.5 shrink-0">
                          <Check size={14} className="text-primary" />
                        </div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* SECTION 4 - PROJECTS */}
        <section id="work" className="bg-black py-24 px-6 bg-noise relative overflow-hidden">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="mb-16">
              <WordsPullUpMultiStyle
                segments={[
                  { text: "Selected work and case studies.", className: "text-[#E1E0CC]" },
                  { text: "Designed with purpose. Built with precision.", className: "text-gray-500 block mt-2" },
                ]}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal text-left !justify-start"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0.95, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: (i % 2) * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-3xl overflow-hidden border border-white/5 relative aspect-square md:aspect-video lg:aspect-[16/10] bg-[#101010]"
                >
                  {project.type === 'video' ? (
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                    />
                  ) : (
                    <>
                      {project.image && (
                        <div className="absolute inset-0">
                          <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                        </div>
                      )}
                      <div className="p-8 h-full flex flex-col justify-between relative z-10">
                        <div>
                          <span className="bg-black/50 backdrop-blur-md text-primary/80 text-[10px] px-3 py-1 rounded-full uppercase tracking-widest border border-white/10">
                            {project.tag}
                          </span>
                          <h3 className="text-3xl md:text-4xl font-medium text-white mt-6 group-hover:text-primary transition-colors">
                            {project.title}
                          </h3>
                          {project.desc && (
                            <p className="text-gray-400 mt-4 text-sm md:text-base leading-relaxed max-w-md">
                              {project.desc}
                            </p>
                          )}
                          {project.skills && (
                            <div className="flex flex-wrap gap-2 mt-6">
                               {project.skills.map(s => (
                                 <span key={s} className="text-[10px] text-gray-500 border border-white/10 px-2 py-0.5 rounded-full">{s}</span>
                               ))}
                            </div>
                          )}
                        </div>
                        
                        <div className="mt-auto">
                           <a 
                             href={project.link} 
                             target="_blank" 
                             rel="noreferrer"
                             className="inline-flex items-center gap-2 bg-primary text-black rounded-full px-6 py-2.5 text-sm font-medium hover:bg-white transition-colors group/btn"
                           >
                             {project.title.includes('Figma') ? 'View in Figma' : 'View Prototype'}
                             <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                           </a>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {project.type === 'video' && (
                    <div className="absolute bottom-8 left-8">
                      <span className="bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-primary/70 border border-white/5 mb-3 block w-fit">
                        {project.tag}
                      </span>
                      <h3 className="text-2xl md:text-4xl font-medium text-[#E1E0CC]">{project.title}</h3>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-16 flex justify-center"
            >
              <motion.div 
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="bg-[#101010] p-1 pr-6 rounded-full border border-white/10 flex items-center gap-4 hover:border-primary/40 hover:bg-[#151515] transition-all duration-500 cursor-default group/live shadow-2xl shadow-primary/5 relative overflow-hidden"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 group-hover/live:scale-110 transition-transform duration-500">
                  <HlsVideo src={ASSETS.HLS_STREAM} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <motion.div 
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"
                    />
                    <span className="text-[10px] text-primary/40 uppercase tracking-[0.2em] font-bold">Status: Online</span>
                  </div>
                  <span className="text-primary/80 text-[10px] sm:text-xs tracking-widest uppercase font-medium">
                    Live Motion Stream <span className="opacity-40 px-1">/</span> Powered by Mux
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <SectionDivider />

        {/* SECTION 5 - TOOLS & CAPABILITIES REIMAGINED */}
        <section id="skills" className="h-screen w-full relative overflow-hidden bg-[#070612] flex items-center">
          {/* Background Video */}
          <div className="absolute inset-0 z-0 ml-[200px] origin-left scale-[1.2]">
            <HlsVideo src={ASSETS.HLS_CAPABILITIES} className="w-full h-full object-cover" />
          </div>
          
          {/* Bottom Fade Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#070612] to-transparent z-10" />

          {/* Content Container */}
          <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-20 flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <BlurIn>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 backdrop-blur-sm bg-white/5">
                  <Sparkles className="w-3 h-3 text-white/80" />
                  <span className="text-sm font-medium text-white/80">New AI Automation Ally</span>
                </div>
              </BlurIn>

              <div className="flex flex-col">
                <SplitText text="DESIGNING SMARTER" className="text-4xl md:text-5xl lg:text-7xl font-medium text-white leading-tight uppercase font-sans tracking-tighter" />
                <div className="flex items-center gap-4 flex-wrap">
                  <SplitText text="EXPERIENCES WITH" className="text-4xl md:text-5xl lg:text-7xl font-medium text-white leading-tight uppercase font-sans tracking-tighter" />
                  <motion.span 
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-4xl md:text-5xl lg:text-7xl font-serif italic text-primary"
                  >
                    AI-DRIVEN WORKFLOWS.
                  </motion.span>
                </div>
              </div>

              <BlurIn delay={0.4}>
                <p className="text-white/80 text-lg font-normal leading-relaxed max-w-xl">
                  Blends UX, UI, and graphic design with AI tools to build faster, smarter, and more scalable digital products.
                </p>
              </BlurIn>
            </div>

            <div className="flex flex-wrap gap-4">
              <BlurIn delay={0.6}>
                <a 
                  href="mailto:bhavanlalith03@gmail.com" 
                  className="bg-white text-[#070612] rounded-full px-8 py-4 font-bold inline-flex items-center gap-2 transition-transform hover:scale-105"
                >
                  Let's Connect
                  <ArrowRight size={18} />
                </a>
              </BlurIn>
            </div>
          </div>
        </section>

        {/* Original Skills Content shifted down or integrated */}
        <section className="bg-[#070612] py-24 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
              <div>
                <h4 className="text-primary text-xs uppercase tracking-[0.3em] mb-8 opacity-50">Design Skills</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SKILLS.design.map((skill, i) => (
                    <motion.div
                      key={skill}
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl px-5 py-4 text-primary/70 text-sm hover:border-primary/30 hover:text-primary transition-all duration-300 relative overflow-hidden group/skill"
                    >
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover/skill:opacity-100 transition-opacity" />
                      <span className="relative z-10">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-primary text-xs uppercase tracking-[0.3em] mb-8 opacity-50">Tech Stack</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {SKILLS.tools.map((tool, i) => (
                    <motion.div
                      key={tool}
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="bg-white/5 backdrop-blur-sm border border-white/5 rounded-xl px-4 py-4 text-primary/60 text-xs hover:border-primary/40 hover:text-primary transition-all duration-300 flex items-center justify-center text-center group/tool"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover/tool:opacity-100 transition-opacity" />
                      <span className="relative z-10 font-bold tracking-tight">{tool}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* SECTION 6 - CONTACT / FOOTER */}
        <section id="contact" className="bg-[#101010] py-32 px-6 text-center relative overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] bg-primary/2 blur-[150px] rounded-full pointer-events-none" />
          <div className="max-w-4xl mx-auto relative z-10">
            <WordsPullUp
              text="Let's build something great."
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-[#E1E0CC] mb-8 leading-tight"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-primary/70 text-base md:text-xl mb-16 max-w-2xl mx-auto"
            >
              Open to product design roles, freelance collaborations, and creative projects.
            </motion.p>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <motion.a
                href="mailto:bhavanlalith03@gmail.com"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-black rounded-full px-8 py-4 font-bold text-lg hover:bg-white transition-colors"
              >
                Say hello →
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/bhavan-mummidi-bb4225280/"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 border border-white/10 text-white rounded-full px-8 py-4 font-bold text-lg hover:bg-white/10 transition-colors"
              >
                LinkedIn ↗
              </motion.a>
              <motion.a
                href="https://behance.net/bhavanlalith"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 border border-white/10 text-white rounded-full px-8 py-4 font-bold text-lg hover:bg-white/10 transition-colors"
              >
                Behance ↗
              </motion.a>
            </div>

            <div className="mt-32 pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 text-gray-500 text-xs tracking-widest uppercase">
              <span>© 2026 Bhavan Mummidi — Hyderabad, India</span>
              <div className="flex gap-8">
                <a href="https://product-ui-ux-design-n0em.bolt.host" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Portfolio Archive</a>
                <span className="text-white/5">|</span>
                <span className="opacity-30">Pixel Perfect Design</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
