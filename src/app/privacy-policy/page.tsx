
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Ozioma Marylinda handles personal information submitted through this portfolio website.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0B0D14] px-4 pb-20 pt-36 text-white sm:px-6 lg:px-8">
      <article className="mx-auto w-full max-w-3xl">
        <header className="mb-10">
          <p className="mb-3 text-sm text-blue-400">Legal information</p>
          <h1 className="text-3xl font-bold sm:text-4xl">
            Privacy Policy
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
              Welcome to my personal portfolio website. I respect your
              privacy and take the protection of your personal information
              seriously.
            </p>
            <p className="mt-3">
              This policy explains what information may be collected when
              you use this website, and how it is used.
            </p>
          </section>

          <section>
            <h2>Who is responsible for your information?</h2>
            <p>
              The website owner is responsible for handling personal
              information collected through this website.
            </p>
            <p className="mt-3">
              If you have a privacy-related question, please contact me through the{" "}
              <Link
                href="/contact"
                className="text-blue-400 underline underline-offset-4"
              >
                Contact page
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              3. Information I collect
            </h2>
            <p>
              When you use the contact form, you may provide:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Your name.</li>
              <li>Your email address.</li>
              <li>The message you choose to send.</li>
            </ul>
            <p className="mt-3">
              The website and its hosting infrastructure may also process
              limited technical information, such as information needed
              to deliver pages, maintain security, and troubleshoot
              technical issues.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              4. Why I use your information
            </h2>
            <p>Your information may be used to:</p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Read and respond to your enquiry.</li>
              <li>Discuss projects, opportunities, or collaborations.</li>
            </ul>
            <p className="mt-3">
              I do not use contact-form submissions to send unsolicited
              marketing emails.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              5. Lawful basis for processing
            </h2>
            <p>
              Depending on the circumstances, information submitted
              through the contact form may be processed because it is
              necessary to respond to a request you have made, or because
              there is a legitimate interest in managing and responding
              to professional enquiries.
            </p>
            <p className="mt-3">
              Where another lawful basis is required, I will rely on the
              applicable basis under relevant data protection law.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              6. Third-party services
            </h2>
            <p>
              This website uses third-party services to operate:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <strong className="text-white">Resend:</strong> Used to
                deliver contact-form submissions to my email. Information
                submitted through the form is processed by Resend for
                email delivery.
              </li>
              <li>
                <strong className="text-white">Vercel:</strong> Used to
                host and deliver this website. Its infrastructure may
                process technical information associated with website
                requests.
              </li>
            </ul>
            <p className="mt-3">
              These providers process information under their own
              applicable terms and privacy practices. Resend states that
              stored data is held in the United States. Information may
              therefore be processed outside your country.
            </p>
            <p className="mt-3">
              You can review their policies:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>
                <a
                  href="https://resend.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline underline-offset-4"
                >
                  Resend Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline underline-offset-4"
                >
                  Vercel Privacy Policy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              7. Data retention
            </h2>
            <p>
              I keep personal information only for as long as it is
              reasonably necessary to respond to enquiries, maintain
              relevant correspondence, and meet applicable legal
              obligations.
            </p>
            <p className="mt-3">
              Third-party providers may apply their own retention
              periods. For example, Resend currently states that email
              and log data is retained for 30 days on its Free, Pro,
              and Scale plans while an account is active. Actual
              retention depends on the service and plan being used.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              8. Cookies and analytics
            </h2>
            <p>
              This website does not intentionally use Google Analytics,
              Vercel Analytics, Vercel Speed Insights, or other
              analytics services to track visitors.
            </p>
            <p className="mt-3">
              Hosting providers or website functionality may use
              necessary technical mechanisms. This policy does not
              guarantee that no cookies or similar technologies are
              present.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              9. Your Privacy Rights
            </h2>

            <p>
              Depending on applicable data protection laws, you may have
              the right to ask me to:
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Explain what personal information I hold about you.</li>
              <li>Provide a copy of your personal information.</li>
              <li>Correct inaccurate personal information.</li>
              <li>Delete personal information where applicable.</li>
              <li>Stop or restrict certain uses of your information where applicable.</li>
              <li>Respect your objection to certain processing.</li>
            </ul>

            <p className="mt-3">
              If you have given consent for a particular use of your
              information, you may also withdraw that consent.
            </p>

            <p className="mt-3">
              To make a privacy request, please contact me through my
              <Link
                href="/contact"
                className="text-blue-400 underline underline-offset-4"
              >
                {" "}Contact page
              </Link>.
              I may ask for reasonable information to verify your identity.
              Some requests may be subject to legal limitations or
              exceptions.
            </p>
          </section>
          
        <section>
          <h2 className="mb-3 text-xl font-semibold text-white">
            10. Security
          </h2>
          <p>
            This website uses third-party services, including Vercel
            for hosting and Resend for email delivery. These providers
            maintain security measures designed to protect their
            infrastructure and the information they process.
          </p>
          <p className="mt-3">
            While I rely on these services to support the security
            of this website, no method of transmitting or storing
            information online can be guaranteed to be completely
            secure.
          </p>
        </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              11. Changes to this policy
            </h2>
            <p>
              This Privacy Policy may be updated when website
              functionality, services, or applicable legal requirements
              change. The latest version will be published on this page
              with an updated date.
            </p>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-semibold text-white">
              12. Contact
            </h2>
            <p>
              If you have questions about this Privacy Policy or how
              your information is handled, please reach out through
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
