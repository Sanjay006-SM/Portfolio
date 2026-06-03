import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { HeroProfile } from "./ProfileImage";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] as const } }),
};

export function Hero() {
  return (
    <section id="top" className="relative pt-32 md:pt-40 pb-24 md:pb-32 overflow-hidden">
      {/* Background ambient */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgba(34,34,34,0.07),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[var(--gradient-fade)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Mobile: photo first */}
          <div className="lg:hidden">
            <HeroProfile />
          </div>

          <div className="lg:col-span-7">
            <motion.div initial="hidden" animate="show" variants={fadeUp} custom={0} className="inline-flex items-center gap-2 rounded-full border hairline bg-surface px-3 py-1 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-foreground animate-pulse" />
              Available for internships & collaborations
            </motion.div>

            <motion.h1
              initial="hidden" animate="show" variants={fadeUp} custom={1}
              className="mt-6 text-balance text-5xl sm:text-6xl md:text-7xl font-semibold tracking-[-0.04em] leading-[0.95]"
            >
              Building intelligent{" "}
              <span className="text-muted-foreground">solutions through AI,</span>{" "}
              embedded systems & software.
            </motion.h1>

            <motion.p
              initial="hidden" animate="show" variants={fadeUp} custom={2}
              className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed"
            >
              I'm <span className="text-foreground">S.M. Sanjay</span> — an AI &amp; Data Science student
              with a Mechatronics background. I design and ship intelligent systems that combine machine
              learning, embedded technology, industrial solutions, and modern software engineering.
            </motion.p>

            <motion.div
              initial="hidden" animate="show" variants={fadeUp} custom={3}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium hover:opacity-90 transition">
                View projects
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-full border hairline bg-background px-5 py-3 text-sm font-medium hover:bg-surface transition">
                <Download className="size-4" /> Download résumé
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition">
                <Mail className="size-4" /> Contact me
              </a>
            </motion.div>
          </div>

          {/* Desktop: photo right */}
          <div className="hidden lg:block lg:col-span-5">
            <HeroProfile />
          </div>
        </div>

        <motion.div
          initial="hidden" animate="show" variants={fadeUp} custom={4}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden border hairline"
        >
          {[
            ["6+", "Featured projects"],
            ["10+", "Tech stacks"],
            ["2+", "Years building"],
            ["∞", "Curiosity"],
          ].map(([k, v]) => (
            <div key={v} className="bg-background p-6">
              <div className="text-3xl font-semibold tracking-tight">{k}</div>
              <div className="mt-1 text-sm text-muted-foreground">{v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
