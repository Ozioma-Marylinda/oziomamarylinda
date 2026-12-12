
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="p-4 pt-26 sm:p-6 sm:pt-26">
      <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0D14] px-4 py-10 sm:px-6 lg:px-10">

        {/* Background glow effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="animate-glow absolute -left-40 top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px] sm:h-96 sm:w-96" />

          <div className="animate-glow-reverse absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-violet-600/15 blur-[120px] sm:h-96 sm:w-96" />
        </div>

        {/* About content */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 py-6 sm:gap-10 lg:grid-cols-2 lg:gap-12">

          {/* About text */}
          <article className="flex flex-col items-start gap-6 overflow-hidden rounded-xl p-2 sm:p-4">

            <div className="w-full space-y-4 text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">

              <h1 className="mb-4 text-center text-4xl font-semibold text-white sm:text-5xl lg:text-left lg:text-6xl">
                About Me
              </h1>

              <p>
                I&apos;m Ozioma Marylinda, a frontend developer passionate about building websites and web applications that solve real-world problems for businesses, organizations, and individuals. I take ideas and turn them into functional, responsive, and user-friendly products that make everyday tasks easier.
              </p>

              <p>
                I work with{" "}
                <span className="font-medium text-white">
                  React, TypeScript, Next.js, and Tailwind CSS
                </span>
                , and I&apos;m continuously learning and improving my skills as I grow towards becoming a well-rounded software engineer.
              </p>

              <p>
                I enjoy learning, exploring new technologies, and taking on challenges that push me to become better at what I do.
              </p>

              <p>
                Have an idea for a website or web application? I&apos;d love to hear about it. Let&apos;s connect and explore what we can build together.
              </p>

            </div>

            {/* Contact links */}
            <div className="w-full space-y-3">
              <h2 className="text-lg font-semibold tracking-wide text-white">
                Contact
              </h2>

              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-400 sm:text-base">

                <Link
                  href="/contact"
                  className="transition-colors duration-200 hover:text-blue-400"
                >
                  Form
                </Link>

                <Link
                  href="mailto:oziomamarylinda@gmail.com"
                  className="transition-colors duration-200 hover:text-blue-400"
                >
                  Email
                </Link>

                <Link
                  href="https://wa.me/2349167809274"
                  className="transition-colors duration-200 hover:text-green-400"
                >
                  WhatsApp
                </Link>

                <Link
                  href="https://www.linkedin.com/in/ozioma-marylinda/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-blue-400"
                >
                  LinkedIn
                </Link>

                <Link
                  href="https://x.com/OziomaMarylinda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-white"
                >
                  X
                </Link>

              </div>
            </div>
          </article>

          {/* Profile image */}
          <article className="w-full">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl bg-slate-800 lg:max-w-none">
            <Image
              src="/images/personal/my profile picture.jpeg"
              alt="my profile picture"
              fill
              unoptimized
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
              className="object-cover object-top"
            />
          </div>
        </article>

        </div>
      </section>
    </main>
  );
}
