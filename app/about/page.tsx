
import Link from "next/link";

import {
  FaJs,
  FaPython,
  FaNodeJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaDocker,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiPrisma,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
} from "react-icons/si";


// ============================================================
// TECHNOLOGIES
// ============================================================

const technologies = [
  // Outer Orbit
  { name: "JavaScript", icon: FaJs },
  { name: "Python", icon: FaPython },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Node.js", icon: FaNodeJs },
  { name: "React", icon: FaReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "HTML", icon: FaHtml5 },
  { name: "CSS", icon: FaCss3Alt },

  // Middle Orbit
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "Docker", icon: FaDocker },
  { name: "Prisma", icon: SiPrisma },
  { name: "MongoDB", icon: SiMongodb },

  // Inner Orbit
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Firebase", icon: SiFirebase },
];


// ============================================================
// ABOUT PAGE
// ============================================================

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* ======================================================
          HERO SECTION
      ======================================================= */}

      <section className="relative overflow-hidden px-6 py-20 md:py-28">

        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">


          {/* ==================================================
              LEFT SIDE
          =================================================== */}

          <div className="z-10">

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
              About Me
            </p>

            <h1 className="mb-7 text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
              I&apos;m{" "}
              <span className="text-blue-400">
                Nouman Mukhtar
              </span>
            </h1>

            <p className="mb-6 max-w-2xl text-lg leading-8 text-gray-300">
              I am a passionate educator, AI Automation Expert and
              Next.js Developer. My professional interests combine
              education, technology, artificial intelligence and
              modern web development.
            </p>

            <p className="mb-8 max-w-2xl text-lg leading-8 text-gray-400">
              I build modern websites, AI-powered applications and
              automation solutions using technologies such as
              Next.js, TypeScript, Python, JavaScript and Node.js.
            </p>

            <Link
              href="/projects"
              className="inline-flex items-center rounded-xl bg-white px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-blue-500 hover:text-white"
            >
              Explore My Projects
              <span className="ml-2">
                →
              </span>
            </Link>

          </div>


          {/* ==================================================
              TECHNOLOGY ANIMATION
          =================================================== */}

          <div className="relative flex h-[550px] items-center justify-center">

            {/* Main Glow */}

            <div className="absolute h-64 w-64 rounded-full bg-blue-500/20 blur-[100px]" />


            {/* =================================================
                OUTER ORBIT
            ================================================== */}

            <div className="absolute h-[500px] w-[500px] animate-[spin_35s_linear_infinite] rounded-full border border-gray-800">

              {technologies.slice(0, 8).map((tech, index) => {

                const Icon = tech.icon;

                const positions = [
                  "left-1/2 -top-8 -translate-x-1/2",
                  "right-[10%] top-[8%]",
                  "right-[-8px] top-1/2 -translate-y-1/2",
                  "right-[10%] bottom-[8%]",
                  "left-1/2 -bottom-8 -translate-x-1/2",
                  "left-[10%] bottom-[8%]",
                  "left-[-8px] top-1/2 -translate-y-1/2",
                  "left-[10%] top-[8%]",
                ];

                return (
                  <div
                    key={tech.name}
                    className={`absolute ${positions[index]}`}
                  >

                    <div
                      title={tech.name}
                      className="group flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-700 bg-gray-950 shadow-xl shadow-black transition-all duration-300 hover:scale-125 hover:border-blue-400 hover:shadow-blue-500/30"
                    >

                      <Icon className="h-8 w-8 text-gray-200 transition group-hover:text-blue-400" />

                    </div>

                  </div>
                );
              })}

            </div>


            {/* =================================================
                MIDDLE ORBIT
            ================================================== */}

            <div className="absolute h-[360px] w-[360px] animate-[spin_25s_linear_infinite_reverse] rounded-full border border-gray-800/80">

              {technologies.slice(8, 14).map((tech, index) => {

                const Icon = tech.icon;

                const positions = [
                  "left-1/2 -top-7 -translate-x-1/2",
                  "right-[3%] top-[22%]",
                  "right-[3%] bottom-[22%]",
                  "left-1/2 -bottom-7 -translate-x-1/2",
                  "left-[3%] bottom-[22%]",
                  "left-[3%] top-[22%]",
                ];

                return (
                  <div
                    key={tech.name}
                    className={`absolute ${positions[index]}`}
                  >

                    <div
                      title={tech.name}
                      className="group flex h-14 w-14 items-center justify-center rounded-xl border border-gray-700 bg-black shadow-lg transition-all duration-300 hover:scale-125 hover:border-blue-400"
                    >

                      <Icon className="h-7 w-7 text-gray-300 transition group-hover:text-blue-400" />

                    </div>

                  </div>
                );
              })}

            </div>


            {/* =================================================
                INNER ORBIT
            ================================================== */}

            <div className="absolute h-[220px] w-[220px] animate-[spin_18s_linear_infinite] rounded-full border border-blue-500/20">

              {technologies.slice(14).map((tech, index) => {

                const Icon = tech.icon;

                const positions = [
                  "left-1/2 -top-6 -translate-x-1/2",
                  "right-[-5px] top-1/2 -translate-y-1/2",
                ];

                return (
                  <div
                    key={tech.name}
                    className={`absolute ${positions[index]}`}
                  >

                    <div
                      title={tech.name}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-gray-950 shadow-lg shadow-blue-500/10"
                    >

                      <Icon className="h-6 w-6 text-blue-400" />

                    </div>

                  </div>
                );
              })}

            </div>


            {/* =================================================
                CENTER
            ================================================== */}

            <div className="relative z-30 flex h-32 w-32 flex-col items-center justify-center rounded-full border border-blue-500/50 bg-gray-950 shadow-2xl shadow-blue-500/20">

              <div className="absolute inset-2 rounded-full border border-gray-800" />

              <span className="relative text-3xl font-black text-white">
                NM
              </span>

              <span className="relative mt-1 text-[9px] font-semibold uppercase tracking-[0.25em] text-blue-400">
                Developer
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* ======================================================
          EDUCATION & EXPERIENCE
      ======================================================= */}

      <section className="border-t border-gray-900 bg-gray-950 px-6 py-20">

        <div className="mx-auto max-w-6xl">

          <div className="mb-12">

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Professional Background
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Education & Experience
            </h2>

          </div>


          <div className="grid gap-8 md:grid-cols-2">


            {/* =================================================
                EDUCATION
            ================================================== */}

            <article className="rounded-2xl border border-gray-800 bg-black p-8 transition duration-300 hover:border-blue-500">

              <h3 className="mb-7 text-2xl font-bold">
                Education
              </h3>

              <div className="space-y-7 text-gray-400">

                <div>

                  <h4 className="text-lg font-semibold text-white">
                    MSc IT
                  </h4>

                  <p className="mt-1">
                    Master of Science in Information Technology
                  </p>

                </div>


                <div>

                  <h4 className="text-lg font-semibold text-white">
                    MPhil Finance
                  </h4>

                  <p className="mt-1">
                    Master of Philosophy in Finance
                  </p>

                </div>


                <div>

                  <h4 className="text-lg font-semibold text-white">
                    Carnegie Mellon University Qatar
                  </h4>

                  <p className="mt-1">
                    Completed courses in Python and C Programming.
                  </p>

                </div>

              </div>

            </article>


            {/* =================================================
                EXPERIENCE
            ================================================== */}

            <article className="rounded-2xl border border-gray-800 bg-black p-8 transition duration-300 hover:border-blue-500">

              <h3 className="mb-7 text-2xl font-bold">
                Professional Experience
              </h3>

              <p className="leading-8 text-gray-400">
                I have more than eight years of teaching experience,
                particularly in Mathematics and Computer Science.
                My teaching approach focuses on simplifying complex
                concepts and helping students develop strong
                conceptual understanding and problem-solving skills.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                In addition to education, I develop modern web
                applications, AI-powered solutions and automation
                systems using current technologies and frameworks.
              </p>

            </article>

          </div>

        </div>

      </section>


      {/* ======================================================
          SKILLS
      ======================================================= */}

      <section className="bg-black px-6 py-20">

        <div className="mx-auto max-w-6xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            My Expertise
          </p>

          <h2 className="mb-10 text-3xl font-bold md:text-4xl">
            Skills & Technologies
          </h2>


          <div className="flex flex-wrap gap-3">

            {[
              "Next.js",
              "TypeScript",
              "JavaScript",
              "React",
              "HTML",
              "CSS",
              "Tailwind CSS",
              "Python",
              "Node.js",
              "Git",
              "GitHub",
              "Docker",
              "Prisma",
              "MongoDB",
              "PostgreSQL",
              "Firebase",
              "AI Automation",
              "Artificial Intelligence",
              "Web Development",
              "Mathematics",
              "Physics",
              "Computer Science",
              "Finance",
            ].map((skill) => (

              <span
                key={skill}
                className="rounded-full border border-gray-800 bg-gray-950 px-5 py-2.5 text-sm font-medium text-gray-300 transition duration-300 hover:border-blue-500 hover:text-blue-400"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>

      </section>


      {/* ======================================================
          PROJECTS
      ======================================================= */}

      <section className="border-t border-gray-900 bg-gray-950 px-6 py-20">

        <div className="mx-auto max-w-4xl text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            My Work
          </p>

          <h2 className="mb-5 text-3xl font-bold md:text-5xl">
            Explore My Projects
          </h2>

          <p className="mx-auto mb-8 max-w-2xl leading-7 text-gray-400">
            Take a look at the websites, AI applications,
            automation projects and other technology solutions
            I have developed.
          </p>


          <Link
            href="/projects"
            className="inline-flex rounded-xl bg-white px-8 py-3.5 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-blue-500 hover:text-white"
          >
            View All Projects →
          </Link>

        </div>

      </section>


      {/* ======================================================
          FOOTER
      ======================================================= */}

      <footer className="border-t border-gray-800 bg-black px-6 py-10">

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">


          {/* Brand */}

          <div className="text-center md:text-left">

            <p className="text-lg font-bold text-white">
              Nouman Mukhtar
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Teacher • AI Automation Expert • Next.js Developer
            </p>

          </div>


          {/* Navigation */}

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap justify-center gap-6 text-sm text-gray-400"
          >

            <Link
              href="/"
              className="transition hover:text-blue-400"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="transition hover:text-blue-400"
            >
              About
            </Link>

            <Link
              href="/projects"
              className="transition hover:text-blue-400"
            >
              Projects
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-blue-400"
            >
              Contact
            </Link>

          </nav>


          {/* Copyright */}

          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Nouman Mukhtar
          </p>

        </div>

      </footer>

    </main>
  );
}
