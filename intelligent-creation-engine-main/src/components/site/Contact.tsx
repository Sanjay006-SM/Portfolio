import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { z } from "zod";
import { Section, SectionHeader } from "./Section";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message required").max(1000),
});

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      setStatus("error");
      return;
    }
    const subject = encodeURIComponent(`Portfolio inquiry from ${parsed.data.name}`);
    const body = encodeURIComponent(`${parsed.data.message}\n\n— ${parsed.data.name} (${parsed.data.email})`);
    window.location.href = `mailto:sanjaysm006@gmail.com?subject=${subject}&body=${body}`;
    setStatus("sent");
    setError(null);
  }

  return (
    <Section id="contact">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHeader
            eyebrow="Contact"
            title={<>Let's build something<br className="hidden md:block" /> intelligent together.</>}
            description="Open to internships, research collaborations, and ambitious side quests. The fastest way to reach me is below."
          />

          <div className="mt-10 space-y-3">
            <ContactLink href="mailto:sanjaysm006@gmail.com" label="sanjaysm006@gmail.com" sub="Email" icon={<Mail className="size-4" />} />
            <ContactLink href="https://github.com/Sanjay006-SM" label="github.com/Sanjay006-SM" sub="GitHub" icon={<GithubIcon />} />
            <ContactLink href="https://www.linkedin.com/in/sanjay-s-m-081810376?utm_source=share_via&utm_content=profile&utm_medium=member_android" label="linkedin.com/in/sanjay-s-m-081810376" sub="LinkedIn" icon={<LinkedinIcon />} />
            <ContactLink href="/resume.pdf" label="Download résumé (PDF)" sub="Résumé" icon={<Download className="size-4" />} download />
          </div>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border hairline bg-background p-7 md:p-9 shadow-soft"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field name="name" label="Name" placeholder="Your name" />
            <Field name="email" label="Email" placeholder="you@domain.com" type="email" />
          </div>
          <div className="mt-5">
            <label className="text-xs font-medium text-muted-foreground">Message</label>
            <textarea
              name="message"
              rows={5}
              maxLength={1000}
              placeholder="Tell me what you're building…"
              className="mt-2 w-full resize-none rounded-xl border hairline bg-surface px-4 py-3 text-sm outline-none focus:bg-background focus:border-foreground transition"
            />
          </div>

          {error && status === "error" && <div className="mt-4 text-sm text-destructive">{error}</div>}
          {status === "sent" && <div className="mt-4 text-sm text-muted-foreground">Opening your email client…</div>}

          <button
            type="submit"
            className="mt-6 group inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-medium hover:opacity-90 transition"
          >
            Send message
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({ name, label, placeholder, type = "text" }: { name: string; label: string; placeholder: string; type?: string }) {
  return (
    <div>
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        maxLength={255}
        className="mt-2 w-full rounded-xl border hairline bg-surface px-4 py-3 text-sm outline-none focus:bg-background focus:border-foreground transition"
      />
    </div>
  );
}

function ContactLink({
  href, label, sub, icon, download,
}: { href: string; label: string; sub: string; icon: React.ReactNode; download?: boolean }) {
  return (
    <a
      href={href}
      download={download}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center justify-between gap-4 rounded-2xl border hairline bg-background px-5 py-4 hover:bg-surface transition"
    >
      <div className="flex items-center gap-4">
        <span className="grid place-items-center size-9 rounded-full bg-surface border hairline">{icon}</span>
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{sub}</div>
          <div className="text-sm font-medium">{label}</div>
        </div>
      </div>
      <ArrowRight className="size-4 text-muted-foreground transition-all group-hover:text-foreground group-hover:translate-x-0.5" />
    </a>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.63 22.41c.57.1.79-.25.79-.55v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.74 1.27 3.41.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.83 0c2.22-1.49 3.2-1.18 3.2-1.18.63 1.6.23 2.78.11 3.07.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.25 5.69.42.36.79 1.07.79 2.16v3.2c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
