import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Award, Download, GraduationCap, Mail, MapPin, Sparkles } from "lucide-react";
import { about, certifications, education, interests, profile, projects, skills } from "../content/portfolio";
import { Section } from "../components/portfolio/Section";
import { Reveal } from "../components/portfolio/Reveal";
import { GithubIcon, LinkedinIcon } from "../components/portfolio/Icons";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samiksha Alhat — Aspiring AI/ML Engineer & Software Developer" },
      { name: "description", content: "Portfolio of Samiksha Alhat, Computer Engineering student in Pune seeking AI/ML and software development internships." },
      { property: "og:title", content: "Samiksha Alhat — Portfolio" },
      { property: "og:description", content: "Aspiring AI/ML Engineer and Software Developer from Pune, India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["About", "about"], ["Skills", "skills"], ["Projects", "projects"],
  ["Education", "education"], ["Certifications", "certifications"], ["Contact", "contact"],
] as const;

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-glow" />
      <Header />
      <main>
        <Hero />
        <Section id="about" eyebrow="About me" title="Learning by building">
          <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
            <Reveal className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              {about.map((p) => <p key={p}>{p}</p>)}
            </Reveal>
            <Reveal delay={150}>
              <div className="glass rounded-2xl p-6">
                <h3 className="flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4 text-primary" /> Career interests</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {interests.map((i) => <li key={i} className="rounded-full border border-border bg-secondary px-3 py-1 text-sm">{i}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section id="skills" eyebrow="Technical skills" title="What I work with">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 80}>
                <div className="glass glass-hover h-full rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-gradient">{s.group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((it) => <li key={it} className="rounded-md bg-secondary px-2.5 py-1 text-sm text-secondary-foreground">{it}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" eyebrow="Featured projects" title="Things I'm building">
          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 100}>
                <article className="glass glass-hover flex h-full flex-col rounded-2xl p-7">
                  <span className="w-fit rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{p.status}</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.statusNote}</p>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{p.description}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {p.highlights.map((h) => <li key={h} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{h}</li>)}
                  </ul>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.tech.map((t) => <li key={t} className="rounded-md bg-secondary px-2 py-0.5 text-xs">{t}</li>)}
                  </ul>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary hover:underline">
                      <GithubIcon className="h-4 w-4" /> View on GitHub
                    </a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" eyebrow="Education" title="Where I study">
          {education.map((e) => (
            <Reveal key={e.school}>
              <div className="glass flex items-start gap-5 rounded-2xl p-7">
                <div className="rounded-xl bg-gradient-primary p-3 text-primary-foreground"><GraduationCap className="h-6 w-6" /></div>
                <div>
                  <h3 className="text-xl font-semibold">{e.degree}</h3>
                  <p className="mt-1 text-muted-foreground">{e.school}</p>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-4 w-4" /> {e.place}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </Section>

        <Section id="certifications" eyebrow="Certifications" title="Continuous learning">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 60}>
                <div className="glass glass-hover flex h-full items-start gap-4 rounded-xl p-5">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-sm text-muted-foreground">{c.issuer}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's connect">
          <Reveal>
            <div className="glass rounded-3xl p-8 md:p-12">
              <p className="max-w-2xl text-lg text-muted-foreground">I'm open to AI/ML Engineering and Software Development internships. Reach me by email or LinkedIn — feel free to check out my code on GitHub too.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-primary"><LinkedinIcon /> LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost"><GithubIcon /> GitHub</a>
                <a href={`mailto:${profile.email}`} className="btn-ghost"><Mail className="h-5 w-5" /> {profile.email}</a>
              </div>
            </div>
          </Reveal>
        </Section>
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl font-semibold text-gradient">SA</a>
        <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
          {nav.map(([l, id]) => <a key={id} href={`#${id}`} className="transition-colors hover:text-foreground">{l}</a>)}
        </nav>
        <a href="#contact" className="flex items-center gap-1.5 text-sm font-medium text-primary"><Mail className="h-4 w-4" /> Contact</a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative px-6 pb-24 pt-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[7fr_4fr]">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" /> Open to internships · {profile.location}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-8 font-display text-6xl font-semibold leading-[1.02] tracking-tight md:text-8xl">
              {profile.name.split(" ")[0]} <span className="text-gradient">{profile.name.split(" ")[1]}</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-xl font-medium text-foreground/90 md:text-2xl">{profile.title}</p>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{profile.intro}</p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary">View Projects <ArrowRight className="h-4 w-4" /></a>
              <a href={profile.resumeUrl} download="Samiksha_Alhat_Resume.pdf" className="btn-ghost"><Download className="h-4 w-4" /> Download Resume</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={250} className="justify-self-center">
          <Portrait />
        </Reveal>
      </div>
    </section>
  );
}

function Portrait() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-glow blur-2xl" />
      <div className="glass relative h-72 w-60 overflow-hidden rounded-[2rem] p-2 md:h-96 md:w-80">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} className="h-full w-full rounded-[1.6rem] object-cover" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-[1.6rem] bg-gradient-primary text-primary-foreground">
            <span className="font-display text-6xl font-semibold md:text-7xl">{initials}</span>
            <span className="text-xs uppercase tracking-[0.25em] opacity-80">Photo coming soon</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. Built with curiosity in Pune.</p>
        <div className="flex gap-4">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-foreground"><LinkedinIcon /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-foreground"><GithubIcon /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-foreground"><Mail className="h-5 w-5" /></a>
        </div>
      </div>
    </footer>
  );
}
