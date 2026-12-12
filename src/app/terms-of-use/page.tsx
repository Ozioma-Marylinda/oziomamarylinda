
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing the use of Ozioma Marylinda's personal portfolio website.",
};

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-[#0B0D14] px-4 pb-20 pt-36 text-white sm:px-6 lg:px-8">
      <article className="mx-auto w-full max-w-3xl">
        <header className="mb-10">
          <p className="mb-3 text-sm text-blue-400">Legal information</p>
          <h1 className="text-3xl font-bold sm:text-4xl">
            Terms of Use
          </h1>
          <p className="mt-4 text-sm text-gray-400">
            Last updated: December 12, 2026
          </p>
        </header>

        <div className="space-y-8 leading-7 text-gray-300">
          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              1. Introduction
            </h2>
            <p>
              Welcome to my personal portfolio website. By accessing
              and using this website, you agree to these Terms of Use.
              If you do not agree with these terms, please do not use
              the website.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              2. Website purpose
            </h2>
            <p>
              This website presents information about my background,
              skills, projects, services, and professional interests.
              It also provides a way to contact me about enquiries,
              opportunities, and collaborations.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              3. Intellectual property
            </h2>
            <p>
              Unless otherwise stated, the original text, design,
              graphics, and other materials on this website belong to
              me or are used with permission.
            </p>
            <p className="mt-3">
              You may view and share links to publicly available
              content. You must not reproduce, redistribute, modify,
              or commercially exploit my original work without
              permission, except where permitted by applicable law.
            </p>
            <p className="mt-3">
              Project names, logos, images, and materials belonging
              to other people or organisations remain the property
              of their respective owners.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              4. Acceptable use
            </h2>
            <p>You agree not to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Use the website for unlawful purposes.</li>
              <li>Attempt to disrupt or damage the website.</li>
              <li>Attempt to gain unauthorised access to its systems.</li>
              <li>Submit misleading, abusive, or harmful content through the contact form.</li>
              <li>Use website content in a way that infringes another person's rights.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              5. Accuracy of information
            </h2>
            <p>
              I aim to keep the information on this website accurate
              and up to date. However, project descriptions, skills,
              availability, and other content may change without
              notice.
            </p>
            <p className="mt-3">
              Website content is provided for general informational
              purposes and should not be treated as a guarantee of
              a particular service, result, or professional outcome.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              6. Third-party websites
            </h2>
              <p>
                This website may include links to external websites,
                such as my LinkedIn and X profile. I am not responsible for
                the content or privacy practices of those websites.
              </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              7. Website availability
            </h2>
            <p>
              I aim to keep this website available and functioning
              properly, but I cannot guarantee uninterrupted access
              or that the website will always be free from errors.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              8. Limitation of liability
            </h2>
            <p>
              To the extent permitted by applicable law, I am not
              responsible for losses arising from reliance on
              information published on this website, temporary
              website interruptions, or the use of third-party
              websites linked from it.
            </p>
            <p className="mt-3">
              Nothing in these terms excludes or limits liability
              where doing so would be unlawful.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              9. Changes to these terms
            </h2>
            <p>
              These Terms of Use may be updated from time to time.
              Changes will be published on this page with an updated
              date. Your continued use of the website after changes
              are published means you are using the updated version.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              10. Governing law
            </h2>
            <p>
              These terms are intended to be interpreted in
              accordance with the laws of the Federal Republic of
              Nigeria, subject to applicable legal requirements.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              11. Contact
            </h2>
            <p>
              If you have questions about these terms, please use
              the{" "}
              <Link
                href="/contact"
                className="text-blue-400 underline underline-offset-4"
              >
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
