
import Button from "../common/Button";
import Link from "next/link";
import ProjectButton from "../common/ProjectButton";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0D14] px-6 py-32">

      {/* Decorative background glow effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-glow absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="animate-glow-reverse absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-blue-500/15 blur-[120px]" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Hi, I&apos;m Ozioma Marylinda.
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg md:text-xl">
          A frontend developer building clean, responsive, and user-friendly
          web applications that solve real-world problems for businesses,
          organizations, and people.
        </p>

        {/* Hero call-to-action buttons */}
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Link href="/projects">
            <ProjectButton>View My Work</ProjectButton>
          </Link>

          <Link href="/contact">
            <Button>Contact Me</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
