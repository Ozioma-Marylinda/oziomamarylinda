
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Futro",
    category: "Campus Marketplace & Errands",
    description:
      "FUTRO is an all-in-one digital ecosystem built for students of the Federal University of Technology Owerri (FUTO). It combines shopping, errands, campus deliveries, and student-powered commerce into one seamless digital experience.",
    image: "/images/projects/Futro 3a.png",
    imageAlt: "Preview of the Futro campus marketplace website",
    href: "https://futroapp.vercel.app/",
    linkLabel: "Explore live project",
  },
  {
    title: "OppPlanet",
    category: "Opportunity & Career Community",
    description:
      "OppPlanet is a growing community that connects people with opportunities, including jobs, internships, scholarships, grants, tech programs, and fellowships. It helps people discover resources that support their learning, growth, and careers.",
    image: "/images/projects/OppPlanet.png",
    imageAlt: "Preview of the OppPlanet project",
    href: "https://whatsapp.com/channel/0029VbDYRjgHrDZgVyadgV10",
    linkLabel: "Join WhatsApp Channel",
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen bg-[#0B0D14] px-6 pb-24 pt-32 sm:px-8 lg:px-12">

      {/* Projects introduction */}
      <section className="mx-auto max-w-7xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Projects
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            A collection of digital experiences and solutions I've worked on,
            built with a focus on usability, functionality, and solving
            real-world problems.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 sm:p-5"
            >
              <article>
                {/* Project screenshot */}
                <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-800">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
                  className="object-cover"
                />
              </div>

                {/* Project information */}
                <div className="pt-6">
                  <p className="text-sm font-medium text-blue-400">
                    {project.category}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-white transition-colors duration-200 group-hover:text-blue-400 sm:text-3xl">
                    {project.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Project link indicator */}
                  <div className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-400 transition-all duration-200 group-hover:gap-3">
                    {project.linkLabel}
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
