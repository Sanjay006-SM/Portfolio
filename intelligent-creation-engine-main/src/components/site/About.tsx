import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const pillars = [
  { t: "Artificial Intelligence", d: "Designing models that perceive, predict, and reason about real-world signals." },
  { t: "Machine Learning", d: "From classical ML to deep learning — building robust, explainable pipelines." },
  { t: "Embedded Systems", d: "ESP32, Arduino and sensor networks bridging the physical and digital." },
  { t: "Industrial Technology", d: "Automation, digital twins, and immersive industrial experiences." },
  { t: "Full-Stack Development", d: "Shipping production interfaces with React, Node, and modern tooling." },
  { t: "Data Science", d: "Turning raw data into clear, actionable intelligence." },
];

export function About() {
  return (
    <Section id="about" className="bg-surface">
      <SectionHeader
        eyebrow="About"
        title={<>From Mechatronics circuits<br className="hidden md:block" /> to intelligent systems.</>}
        description="My journey began with gears, sensors, and microcontrollers — a Diploma in Mechatronics that taught me how machines think. Today I'm pursuing AI & Data Science to give those machines a mind: systems that sense, learn, decide, and act."
      />

      <div className="mt-16 grid gap-px bg-border rounded-3xl overflow-hidden border hairline">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {pillars.map((p, i) => (
            <motion.div
              key={p.t}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-background p-8 hover:bg-surface transition-colors"
            >
              <div className="text-sm text-muted-foreground">0{i + 1}</div>
              <div className="mt-3 text-xl font-semibold tracking-tight">{p.t}</div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{p.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
