
import ContactForm from "@/src/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <main className="px-4 pb-16 pt-40 sm:px-6 sm:pb-20 sm:pt-44 lg:px-8">
      <section className="mx-auto w-full max-w-3xl">

        <header className="mb-8 space-y-4 sm:mb-10">
          <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Contact Me
          </h1>

          <p className="max-w-2xl text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">
            Have a project, opportunity, or idea?
            Send me a message and I&apos;ll get back to you.
          </p>
        </header>

        <ContactForm />

      </section>
    </main>
  );
}
