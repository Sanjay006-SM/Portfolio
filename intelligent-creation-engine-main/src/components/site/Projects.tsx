import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const projects = [
  {
    n: "01",
    title: "Smart Vehicle Black Box",
    domain: "Embedded · IoT",
    desc: "A smart vehicle monitoring system that records sensor data, detects crashes, monitors vehicle conditions, and stores information in the cloud for safety analysis.",
    tech: ["ESP32", "IoT", "Sensors", "Cloud"],
  },
  {
    n: "02",
    title: "Logistics Delay Prediction",
    domain: "Machine Learning",
    desc: "An AI-powered logistics solution that predicts shipment delays, analyzes transportation risks, and generates intelligent risk scores using machine learning.",
    tech: ["Python", "Random Forest", "ML"],
  },
  {
    n: "03",
    title: "Road Risk Analysis",
    domain: "Data Science",
    desc: "A data-driven transportation safety platform that analyzes road conditions and identifies potential travel risks to support safer route planning.",
    tech: ["Python", "Data Analytics", "AI"],
  },
  {
    n: "04",
    title: "Industrial Digital Twin",
    domain: "Industrial · 3D",
    desc: "A web-based immersive industrial experience that allows users to remotely explore virtual industrial environments through real-time pixel streaming.",
    tech: ["Unreal Engine", "Pixel Streaming", "Web"],
  },
  {
    n: "05",
    title: "Speech Sentiment Analysis",
    domain: "AI · NLP",
    desc: "An intelligent speech analysis system that converts voice recordings into text and identifies emotional sentiment using AI models.",
    tech: ["Whisper", "NLP", "ML"],
  },
  {
    n: "06",
    title: "Agentic AI Web Automation",
    domain: "Agentic AI",
    desc: "An AI assistant capable of browsing websites, extracting information, and automating web-based tasks using LLMs and Playwright.",
    tech: ["Gemini API", "Playwright", "Python"],
  },
];

export function Projects() {
  return (
    <Section id="projects" className="bg-surface">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <SectionHeader
          eyebrow="Selected Work"
          title={<>Projects that blur the line<br className="hidden md:block" /> between bits and atoms.</>}
        />
        <div className="text-sm text-muted-foreground">Six of many · 2023 – present</div>
      </div>

      <div className="mt-16 grid md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
            className="group relative rounded-3xl bg-background border hairline overflow-hidden hover:shadow-card transition-all duration-500"
          >
            {/* Visual */}
            <div className="relative aspect-[16/10] bg-surface overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,#fff_0%,#f0f0f0_100%)]" />
              <ProjectArt index={i} />
              <div className="absolute top-4 left-4 text-[11px] tracking-[0.2em] uppercase text-muted-foreground">{p.domain}</div>
              <div className="absolute top-4 right-4 text-sm text-muted-foreground">{p.n}</div>
            </div>

            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-semibold tracking-tight">{p.title}</h3>
                <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs rounded-full border hairline px-2.5 py-1 text-muted-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

function ProjectArt({ index }: { index: number }) {
  // Minimal abstract SVG art per project — keeps it premium without stock photos
  const arts = [
    <svg key="0" viewBox="0 0 400 250" className="absolute inset-0 w-full h-full">
      <g stroke="#222" strokeWidth="0.6" fill="none" opacity="0.55">
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx="200" cy="125" r={10 + i * 8} />
        ))}
      </g>
      <circle cx="200" cy="125" r="4" fill="#222" />
    </svg>,
    <svg key="1" viewBox="0 0 400 250" className="absolute inset-0 w-full h-full">
      <polyline points="20,200 70,160 110,180 160,110 210,140 260,70 310,100 380,40" stroke="#222" strokeWidth="1.5" fill="none" />
      {[[20,200],[70,160],[110,180],[160,110],[210,140],[260,70],[310,100],[380,40]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="3" fill="#222" />
      ))}
    </svg>,
    <svg key="2" viewBox="0 0 400 250" className="absolute inset-0 w-full h-full">
      <g stroke="#222" strokeWidth="0.5" opacity="0.5">
        {Array.from({ length: 20 }).map((_, i) => <line key={i} x1="0" y1={i * 13} x2="400" y2={i * 13 - 60} />)}
      </g>
      <path d="M20,180 C100,80 200,200 380,60" stroke="#222" strokeWidth="2" fill="none" />
    </svg>,
    <svg key="3" viewBox="0 0 400 250" className="absolute inset-0 w-full h-full">
      <g stroke="#222" fill="none" strokeWidth="1">
        <rect x="80" y="60" width="240" height="130" />
        <rect x="80" y="60" width="240" height="130" transform="skewX(-15) translate(20,0)" opacity="0.4" />
        <line x1="80" y1="60" x2="120" y2="40" /><line x1="320" y1="60" x2="360" y2="40" />
        <line x1="80" y1="190" x2="120" y2="170" /><line x1="320" y1="190" x2="360" y2="170" />
        <line x1="120" y1="40" x2="360" y2="40" /><line x1="360" y1="40" x2="360" y2="170" />
      </g>
    </svg>,
    <svg key="4" viewBox="0 0 400 250" className="absolute inset-0 w-full h-full">
      <g stroke="#222" strokeWidth="1.2">
        {Array.from({ length: 60 }).map((_, i) => {
          const h = 20 + Math.abs(Math.sin(i * 0.6)) * 90;
          return <line key={i} x1={20 + i * 6} y1={125 - h / 2} x2={20 + i * 6} y2={125 + h / 2} />;
        })}
      </g>
    </svg>,
    <svg key="5" viewBox="0 0 400 250" className="absolute inset-0 w-full h-full">
      <g stroke="#222" fill="none">
        <circle cx="120" cy="125" r="40" />
        <circle cx="280" cy="125" r="40" />
        <line x1="160" y1="125" x2="240" y2="125" strokeDasharray="4 4" />
        <circle cx="120" cy="125" r="3" fill="#222" />
        <circle cx="280" cy="125" r="3" fill="#222" />
      </g>
    </svg>,
  ];
  return arts[index] ?? null;
}
