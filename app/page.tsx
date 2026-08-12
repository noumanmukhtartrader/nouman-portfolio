
import Link from "next/link";
import Script from "next/script";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nouman Mukhtar",
  url: "https://yourdomain.com",
  jobTitle: "AI Automation Expert & Next.js Developer",
  description:
    "Nouman Mukhtar is an AI Automation Expert, Next.js Developer, educator, and technology professional specializing in modern web development and intelligent automation.",
  knowsAbout: [
    "Artificial Intelligence",
    "AI Automation",
    "Next.js",
    "TypeScript",
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Python",
    "Web Development",
    "SEO",
    "Answer Engine Optimization",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Nouman Mukhtar",
  url: "https://yourdomain.com",
  description: "Official portfolio website of Nouman Mukhtar.",
  author: {
    "@type": "Person",
    name: "Nouman Mukhtar",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Person Schema */}
      <Script
        id="person-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />

      {/* Website Schema */}
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      <div className="min-h-screen bg-slate-950 text-white">

        {/* ================= HEADER ================= */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8"
          >
            {/* Logo */}
            <Link
              href="/"
              className="text-xl font-bold tracking-tight"
              aria-label="Nouman Mukhtar home"
            >
              Nouman<span className="text-blue-400">.</span>
            </Link>

            {/* Navigation */}
            <div className="hidden items-center gap-8 md:flex">
              <Link
                href="/"
                className="text-sm text-white transition hover:text-blue-400"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="text-sm text-slate-300 transition hover:text-blue-400"
              >
                About
              </Link>

              <Link
                href="/projects"
                className="text-sm text-slate-300 transition hover:text-blue-400"
              >
                Projects
              </Link>


            </div>


          </nav>
        </header>

        {/* ================= MAIN ================= */}
        <main>

          {/* ================= HERO SECTION ================= */}
          <section
            aria-labelledby="hero-heading"
            className="relative overflow-hidden"
          >
            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">

              <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

                {/* ===== INTRODUCTION ===== */}
                <div className="max-w-3xl">

                  <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
                    AI Automation • Next.js • Technology
                  </p>

                  <h1
                    id="hero-heading"
                    className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
                  >
                    Hi, I&apos;m{" "}
                    <span className="text-blue-400">
                      Nouman Mukhtar
                    </span>
                  </h1>

                  <h2 className="mt-6 text-2xl font-semibold text-slate-200 sm:text-3xl">
                    AI Automation Expert & Next.js Developer
                  </h2>

                  <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                    I build modern web applications, intelligent AI-powered
                    automation systems, and digital experiences that help
                    businesses and people work smarter.
                  </p>

                  <div className="mt-10 flex flex-wrap gap-4">

                    <Link
                      href="/projects"
                      className="rounded-full bg-blue-500 px-7 py-3.5 font-semibold transition hover:bg-blue-400"
                    >
                      View My Projects
                    </Link>

                    <Link
                      href="/about"
                      className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-blue-400 hover:text-blue-400"
                    >
                      About Me
                    </Link>

                  </div>

                </div>

                {/* ===== PROFILE IMAGE ===== */}
                <div className="flex justify-center lg:justify-end">

                  <div className="relative">

                    {/* Glow behind image */}
                    <div
                      aria-hidden="true"
                      className="absolute -inset-6 rounded-full bg-blue-500/20 blur-3xl"
                    />

                    {/* Image Container */}
                    <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-white/10 bg-slate-800 shadow-2xl sm:h-80 sm:w-80 lg:h-96 lg:w-96">

                      <img
                        src="/nouman.png"
                        alt="Nouman Mukhtar - AI Automation Expert and Next.js Developer"
                        width={640}
                        height={640}
                        className="h-full w-full object-cover"
                        loading="eager"
                        fetchPriority="high"
                      />

                    </div>

                  </div>

                </div>

              </div>
            </div>
          </section>

          {/* ================= ABOUT SECTION ================= */}
          <section
            aria-labelledby="about-heading"
            className="border-t border-white/10"
          >
            <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

              <div className="max-w-3xl">

                <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                  About Me
                </p>

                <h2
                  id="about-heading"
                  className="mt-3 text-3xl font-bold sm:text-4xl"
                >
                  Building technology with purpose
                </h2>

                <p className="mt-6 leading-8 text-slate-400">
                  I&apos;m Nouman Mukhtar, a technology professional focused
                  on AI automation, modern web development, and digital
                  solutions. My work combines software development,
                  artificial intelligence, automation, and education.
                </p>

                <Link
                  href="/about"
                  className="mt-6 inline-block font-semibold text-blue-400 hover:text-blue-300"
                >
                  Learn more about me →
                </Link>

              </div>

            </div>
          </section>

          {/* ================= EXPERTISE SECTION ================= */}
          <section
            aria-labelledby="expertise-heading"
            className="border-t border-white/10"
          >
            <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

              <div className="max-w-2xl">

                <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                  Expertise
                </p>

                <h2
                  id="expertise-heading"
                  className="mt-3 text-3xl font-bold sm:text-4xl"
                >
                  What I work with
                </h2>

              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                {/* AI Automation */}
                <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-xl font-semibold">
                    AI Automation
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Designing intelligent workflows and automation systems
                    that reduce repetitive work and improve productivity.
                  </p>
                </article>

                {/* Next.js */}
                <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-xl font-semibold">
                    Next.js Development
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Building fast, scalable and SEO-friendly applications
                    using Next.js, React and TypeScript.
                  </p>
                </article>

                {/* Web Development */}
                <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-xl font-semibold">
                    Web Development
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Creating responsive and accessible websites using modern
                    frontend technologies.
                  </p>
                </article>

                {/* Education */}
                <article className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-xl font-semibold">
                    Technology Education
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    Teaching computer science, programming, mathematics and
                    technology concepts through practical learning.
                  </p>
                </article>

              </div>
            </div>
          </section>

          {/* ================= PROJECTS SECTION ================= */}
          <section
            aria-labelledby="projects-heading"
            className="border-t border-white/10"
          >
            <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

                <div>

                  <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                    Portfolio
                  </p>

                  <h2
                    id="projects-heading"
                    className="mt-3 text-3xl font-bold sm:text-4xl"
                  >
                    Featured Projects
                  </h2>

                </div>

                <Link
                  href="/projects"
                  className="font-semibold text-blue-400 hover:text-blue-300"
                >
                  View all projects →
                </Link>

              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2">

                {/* AI Personal Assistant */}
                <article className="rounded-2xl border border-white/10 bg-white/5 p-8">

                  <p className="text-sm text-blue-400">
                    AI Automation
                  </p>

                  <h3 className="mt-3 text-2xl font-bold">
                    AI Personal Assistant
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    An AI-powered assistant designed to automate tasks,
                    manage information and improve digital productivity.
                  </p>

                </article>

                {/* Next.js Applications */}
                <article className="rounded-2xl border border-white/10 bg-white/5 p-8">

                  <p className="text-sm text-blue-400">
                    Web Development
                  </p>

                  <h3 className="mt-3 text-2xl font-bold">
                    Modern Next.js Applications
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    Modern web applications built with Next.js, TypeScript,
                    responsive interfaces and SEO-focused architecture.
                  </p>

                </article>

              </div>
            </div>
          </section>

          {/* ================= CONTACT CTA ================= */}
          <section
            aria-labelledby="contact-heading"
            className="border-t border-white/10"
          >
            <div className="mx-auto max-w-4xl px-6 py-24 text-center">

              <h2
                id="contact-heading"
                className="text-3xl font-bold sm:text-4xl"
              >
                Let&apos;s build something meaningful
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
                Have a project, automation idea, or technology challenge?
                Let&apos;s connect and explore how we can turn the idea into
                a practical digital solution.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-block rounded-full bg-blue-500 px-8 py-3.5 font-semibold transition hover:bg-blue-400"
              >
                Contact Nouman
              </Link>

            </div>
          </section>

        </main>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-white/10">

          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">

            <p>
              © {new Date().getFullYear()} Nouman Mukhtar. All rights reserved.
            </p>

            <nav
              aria-label="Footer navigation"
              className="flex gap-5"
            >
              <Link href="/about" className="hover:text-white">
                About
              </Link>

              <Link href="/projects" className="hover:text-white">
                Projects
              </Link>

              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </nav>

          </div>

        </footer>

      </div>
    </>
  );
}