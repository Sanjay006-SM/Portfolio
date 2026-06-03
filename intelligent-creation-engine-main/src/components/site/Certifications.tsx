import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { Section, SectionHeader } from "./Section";

const certs = [
  { name: "Machine Learning Specialization", issuer: "Coursera", year: "2024" },
  { name: "Python for Data Science", issuer: "IBM", year: "2024" },
  { name: "Embedded Systems with ESP32", issuer: "Udemy", year: "2024" },
  { name: "Caterpillar Autonomy Challenge", issuer: "Caterpillar", year: "2025" },
  { name: "Generative AI Fundamentals", issuer: "Google Cloud", year: "2025" },
  { name: "Full-Stack Web Development", issuer: "freeCodeCamp", year: "2024" },
];

export function Certifications() {
  return (
    <Section id="certifications" className="bg-surface">
      <SectionHeader eyebrow="Credentials" title="Certifications & milestones." />
      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {certs.map((c, i) => (
          <motion.div
            key={c.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="rounded-2xl bg-background border hairline p-6 hover:shadow-soft transition"
          >
            <div className="flex items-start justify-between">
              <Award className="size-5" />
              <span className="text-xs text-muted-foreground">{c.year}</span>
            </div>
            <div className="mt-6 text-lg font-semibold tracking-tight leading-snug">{c.name}</div>
            <div className="mt-1 text-sm text-muted-foreground">{c.issuer}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
