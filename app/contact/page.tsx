import Link from "next/link";
import {
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function ContactPage() {
  const phoneNumber = "923008600910";

  const whatsappMessage = encodeURIComponent(
    "Hello Nouman Mukhtar, I would like to get in touch with you."
  );

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;

  return (
    <main className="min-h-screen bg-black text-white">

      {/* =====================================================
          HERO / CONTACT SECTION
      ====================================================== */}

      <section className="px-6 py-20 md:py-28">

        <div className="mx-auto max-w-6xl">

          {/* Heading */}

          <div className="mb-14 text-center">

            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              Get In Touch
            </p>

            <h1 className="mb-5 text-4xl font-extrabold md:text-6xl">
              Contact{" "}
              <span className="text-blue-400">
                Nouman Mukhtar
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-lg leading-8 text-gray-400">
              Have a question, project idea, collaboration opportunity,
              or simply want to connect? Feel free to contact me directly.
            </p>

          </div>


          {/* =================================================
              CONTACT CARDS
          ================================================== */}

          <div className="grid gap-6 md:grid-cols-3">


            {/* WhatsApp */}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-gray-800 bg-gray-950 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-green-500 hover:shadow-xl hover:shadow-green-500/10"
            >

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/10">

                <FaWhatsapp className="h-7 w-7 text-green-500 transition group-hover:scale-110" />

              </div>

              <h2 className="mb-2 text-xl font-bold">
                WhatsApp
              </h2>

              <p className="mb-4 text-gray-400">
                Send me a direct WhatsApp message.
              </p>

              <span className="font-semibold text-green-400">
                +92 300 8600910 →
              </span>

            </a>


            {/* Phone */}

            <a
              href="tel:+923008600910"
              className="group rounded-2xl border border-gray-800 bg-gray-950 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10"
            >

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10">

                <FaPhone className="h-6 w-6 text-blue-400 transition group-hover:scale-110" />

              </div>

              <h2 className="mb-2 text-xl font-bold">
                Phone
              </h2>

              <p className="mb-4 text-gray-400">
                Call me directly on my phone.
              </p>

              <span className="font-semibold text-blue-400">
                +92 300 8600910 →
              </span>

            </a>


            {/* Email */}

            <a
              href="mailto:nouman@example.com"
              className="group rounded-2xl border border-gray-800 bg-gray-950 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/10"
            >

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10">

                <FaEnvelope className="h-6 w-6 text-purple-400 transition group-hover:scale-110" />

              </div>

              <h2 className="mb-2 text-xl font-bold">
                noumanuos@gmail.com
              </h2>

              <p className="mb-4 text-gray-400">
                Send me an email for professional inquiries.
              </p>

              <span className="font-semibold text-purple-400">
                Send Email →
              </span>

            </a>

          </div>


          {/* =================================================
              DIRECT WHATSAPP CTA
          ================================================== */}

          <div className="mt-12 overflow-hidden rounded-3xl border border-gray-800 bg-gray-950">

            <div className="relative px-8 py-14 text-center md:px-16">

              {/* Background Glow */}

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/10 blur-[100px]" />

              <div className="relative">

                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/10">

                  <FaWhatsapp className="h-10 w-10 text-green-500" />

                </div>

                <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                  Let&apos;s Connect on WhatsApp
                </h2>

                <p className="mx-auto mb-8 max-w-2xl leading-7 text-gray-400">
                  Click the button below to start a direct WhatsApp
                  conversation with me.
                </p>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-green-500 px-8 py-4 font-bold text-black transition-all duration-300 hover:scale-105 hover:bg-green-400"
                >

                  <FaWhatsapp className="h-6 w-6" />

                  Chat With Me on WhatsApp

                </a>

                <p className="mt-5 text-sm text-gray-500">
                  +92 300 8600910
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              LOCATION / INFORMATION
          ================================================== */}

          <div className="mt-8 grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-gray-800 bg-gray-950 p-8">

              <div className="flex items-start gap-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10">

                  <FaMapMarkerAlt className="h-5 w-5 text-red-400" />

                </div>

                <div>

                  <h3 className="mb-2 text-xl font-bold">
                    Location
                  </h3>

                  <p className="text-gray-400">
                    Pakistan
                  </p>

                </div>

              </div>

            </div>


            <div className="rounded-2xl border border-gray-800 bg-gray-950 p-8">

              <h3 className="mb-3 text-xl font-bold">
                Professional Services
              </h3>

              <p className="leading-7 text-gray-400">
                Web Development, Next.js Development, AI Automation,
                Educational Technology and AI-powered solutions.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          NAVIGATION
      ====================================================== */}

      <section className="border-t border-gray-900 bg-gray-950 px-6 py-12">

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-5 text-center">

          <p className="text-gray-500">
            Explore more
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <Link
              href="/"
              className="rounded-lg border border-gray-800 px-5 py-2.5 text-sm text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="rounded-lg border border-gray-800 px-5 py-2.5 text-sm text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
            >
              About
            </Link>

            <Link
              href="/projects"
              className="rounded-lg border border-gray-800 px-5 py-2.5 text-sm text-gray-300 transition hover:border-blue-500 hover:text-blue-400"
            >
              Projects
            </Link>

          </div>

        </div>

      </section>


      {/* =====================================================
          FOOTER
      ====================================================== */}

      <footer className="border-t border-gray-800 bg-black px-6 py-10">

        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 md:flex-row">

          <div className="text-center md:text-left">

            <p className="text-lg font-bold">
              Nouman Mukhtar
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Teacher • AI Automation Expert • Next.js Developer
            </p>

          </div>

          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Nouman Mukhtar. All rights reserved.
          </p>

        </div>

      </footer>

    </main>
  );
}

