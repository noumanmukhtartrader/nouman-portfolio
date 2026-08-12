
import Link from "next/link";

export default function ProjectsPage() {
  const projects = [
    {
      title: "AI Personal Assistant",
      slug: "ai-personal-assistant",
      video: "/videos/project-1.mp4",

      images: [
        "/images/project-1-image-1.png",
        "/images/project-1-image-2.png",
      ],

      description:
        "An AI-powered personal assistant designed to automate tasks and improve productivity.",
    },

        {
      title: "AI Personal Assistant",
      slug: "ai-personal-assistant",
      video: "/videos/video2.mp4",

      images: [
        "/images/images.jpg",
        "/images/n8n.jpg",
      ],

      description:
        "An AI-powered personal assistant designed to automate tasks and improve productivity.",
    },
    // Add more projects like this
    // {
    //   title: "Nouman GPT",
    //   slug: "nouman-gpt",
    //   video: "/videos/project-2.mp4",
    //   images: [
    //     "/images/project-2-image-1.png",
    //     "/images/project-2-image-2.png",
    //   ],
    //   description:
    //     "A custom AI chatbot developed using Next.js, TypeScript and AI APIs.",
    // },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-white/10">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8"
        >
          <Link href="/" className="text-xl font-bold">
            Nouman<span className="text-blue-400">.</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-slate-300 hover:text-blue-400"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="text-slate-300 hover:text-blue-400"
            >
              About
            </Link>

            <Link
              href="/projects"
              className="text-blue-400"
            >
              Projects
            </Link>

            <Link
              href="/contact"
              className="text-slate-300 hover:text-blue-400"
            >
              Contact
            </Link>
          </div>
        </nav>
      </header>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        {/* Page Heading */}
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Portfolio
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            My Projects
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Explore some of my projects and development work.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid gap-8 md:grid-cols-2">

          {projects.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >

              {/* =========================
                  VIDEO
              ========================== */}
              <video
                controls
                preload="metadata"
                className="aspect-video w-full bg-black object-cover"
              >
                <source
                  src={project.video}
                  type="video/mp4"
                />

                Your browser does not support the video element.
              </video>

              {/* =========================
                  IMAGES BELOW VIDEO
              ========================== */}
              <div className="grid grid-cols-2 gap-3 p-3">

                {project.images.map((image, index) => (
                  <div
                    key={image}
                    className="overflow-hidden rounded-xl border border-white/10"
                  >
                    <img
                      src={image}
                      alt={`${project.title} screenshot ${index + 1}`}
                      width={800}
                      height={500}
                      loading="lazy"
                      className="h-48 w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </div>
                ))}

              </div>

              {/* =========================
                  PROJECT INFORMATION
              ========================== */}
              <div className="p-6">

                <h2 className="text-2xl font-bold">
                  {project.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>

                {/* Project Link */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-5 inline-block rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
                >
                  View Project →
                </Link>

              </div>

            </article>
          ))}

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Nouman Mukhtar. All rights reserved.
        </div>
      </footer>

    </main>
  );
}