import { motion } from "framer-motion";
import { Section, SectionHeader } from "./Section";

const groups = [
  { title: "Programming", items: ["Python", "Java", "JavaScript", "SQL"] },
  { title: "AI & Data Science", items: ["Machine Learning", "Pandas", "NumPy", "Scikit-Learn"] },
  { title: "Embedded Systems", items: ["Arduino", "ESP32", "IoT", "Sensors"] },
  { title: "Web Development", items: ["React", "Node.js", "Tailwind CSS"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Figma"] },
];

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Skills"
        title="A toolkit built across hardware and software."
        description="Polyglot by necessity — fluent in the languages of data, devices, and the web."
      />

      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.06 }}
            className="rounded-2xl border hairline bg-background p-7 hover:shadow-soft transition-shadow"
          >
            <div className="text-sm font-medium text-muted-foreground">{g.title}</div>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="inline-flex items-center rounded-full bg-surface border hairline px-3 py-1.5 text-sm"
                >
                  {it}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
