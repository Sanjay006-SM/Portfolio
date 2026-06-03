import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Skills } from "@/components/site/Skills";
import { Projects } from "@/components/site/Projects";
import { Journey } from "@/components/site/Journey";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S.M. Sanjay — AI & Data Science · Embedded Systems · Software" },
      {
        name: "description",
        content:
          "Portfolio of S.M. Sanjay — AI & Data Science student with a Mechatronics background. Building intelligent systems with machine learning, embedded technology, and modern software.",
      },
      { property: "og:title", content: "S.M. Sanjay — AI Engineer & Software Developer" },
      {
        property: "og:description",
        content:
          "Intelligent systems across AI, embedded, and full-stack — a portfolio of selected work.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "S.M. Sanjay",
          jobTitle: "AI & Data Science Student",
          description:
            "AI & Data Science student with a Diploma in Mechatronics. Builds intelligent systems across AI, embedded, and full-stack software.",
          knowsAbout: [
            "Artificial Intelligence",
            "Machine Learning",
            "Embedded Systems",
            "IoT",
            "Industrial Automation",
            "Full Stack Development",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Journey />
      <Contact />
      <Footer />
    </main>
  );
}
