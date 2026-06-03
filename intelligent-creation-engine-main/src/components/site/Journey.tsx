import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const items = [
  { year: "2022", title: "Diploma in Mechatronics", body: "Foundations in electronics, mechanics, control systems, and embedded programming." },
  { year: "2024", title: "Smart Vehicle Black Box", body: "Designed and built an ESP32-based crash & telemetry system with cloud reporting." },
  { year: "2025", title: "B.Tech in Aids", body: "Studied at Sri Eshwar College of Engineering while focusing on applied AI and intelligent systems." },
  { year: "2026", title: "AI & Data Science Studies", body: "Began deep work in machine learning, statistics, and intelligent systems design." },
  { year: "2026", title: "Machine Learning Projects", body: "Shipped logistics delay prediction and road risk analysis using classical ML." },
  { year: "2026", title: "Agentic AI Projects", body: "Built autonomous web agents powered by LLMs and browser automation." },
  { year: "2026", title: "Industrial Digital Twin", body: "Developed an immersive pixel-streamed industrial environment for the web." },
];

export function Journey() {
  return (
    <Section id="journey">
      <SectionHeader eyebrow="Journey" title="A timeline of curiosity, compounded." />

      <div className="mt-16 relative">
        <div className="absolute left-[7.5rem] top-0 bottom-0 w-px bg-border hidden md:block" />
        <div className="space-y-10">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="md:grid md:grid-cols-[8rem_1fr] md:gap-10 relative"
            >
              <div className="text-sm font-medium text-muted-foreground md:pt-1">{it.year}</div>
              <div className="relative">
                <span className="absolute -left-[5.4rem] top-2 hidden md:block size-2 rounded-full bg-foreground" />
                <div className="text-xl font-semibold tracking-tight">{it.title}</div>
                <p className="mt-2 text-muted-foreground leading-relaxed max-w-2xl">{it.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
