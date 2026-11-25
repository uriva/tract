import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata = {
  title: "Privacy Policy — Tract",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b border-border">
        <div className="max-w-3xl mx-auto w-full flex items-center justify-between px-6 h-14">
          <Link
            href="/"
            className="text-base font-semibold tracking-tight hover:opacity-70 transition-opacity"
          >
            tract
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-16">
        <article className="prose-contract space-y-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm text-muted-foreground">
              Last updated: November 25, 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              1. Information we collect
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              When you use Tract, we collect and store the following
              information:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-foreground">Email address</strong> —
                used for authentication and to identify you to other contract
                participants.
              </li>
              <li>
                <strong className="text-foreground">
                  Contract content, issues &amp; comments
                </strong>{" "}
                — the text of contracts you create and edit (including all
                committed versions and summaries), as well as discussion issues,
                comments, and <code className="text-foreground">@tract</code>{" "}
                mentions.
              </li>
              <li>
                <strong className="text-foreground">
                  Signature information
                </strong>{" "}
                — your full legal name and drawn signature image PNG (stored as{" "}
                <code className="text-foreground">signatureData</code>) along
                with signing timestamps when you sign a contract.
              </li>
              <li>
                <strong className="text-foreground">
                  Analytics, cookies &amp; error diagnostics
                </strong>{" "}
                — product usage events, page views, and user identification
                (via PostHog <code className="text-foreground">identify</code>,
                using browser cookies and localStorage), as well as technical
                error logs collected through Anomalisa to diagnose bugs.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              2. How we use your information
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground leading-relaxed">
              <li>To provide, host, and maintain the Tract service.</li>
              <li>To authenticate your identity and manage your account.</li>
              <li>
                To enable versioned contract collaboration, discussion issues,
                and electronic signature recording between participants.
              </li>
              <li>
                To power AI-assisted drafting, automated commit messages, and
                contract summaries.
              </li>
              <li>
                To understand product usage (via PostHog) and diagnose errors
                (via Anomalisa).
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              3. AI processing
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Tract uses third-party AI services in two ways:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-foreground">Prompt2Bot</strong> — when
                you use &ldquo;Ask Tract&rdquo; or mention{" "}
                <code className="text-foreground">@tract</code> in an issue
                comment, your contract content, issue context, and prompt are
                sent to Prompt2Bot (and its underlying AI models) to draft
                revisions and respond to comments.
              </li>
              <li>
                <strong className="text-foreground">Google Gemini</strong> —
                your contract content and diffs are sent to Google Gemini to
                generate commit messages and contract summaries (not only when
                using &ldquo;Ask Tract&rdquo;).
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We do not use your contract content to train our own AI models.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              4. Data sharing &amp; subprocessors
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We do not sell your personal information. Your contract content,
              issues, comments, and signatures are shared with the participants
              you collaborate with on a contract. We rely on the following
              third-party subprocessors to operate Tract:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-foreground">Vercel</strong> — web
                application and serverless API hosting.
              </li>
              <li>
                <strong className="text-foreground">InstantDB</strong> —
                authentication and cloud database storage (including contracts,
                issues, comments, full legal names, and{" "}
                <code className="text-foreground">signatureData</code> PNGs).
              </li>
              <li>
                <strong className="text-foreground">Prompt2Bot</strong> —
                &ldquo;Ask Tract&rdquo; and{" "}
                <code className="text-foreground">@tract</code> issue comment AI
                orchestration.
              </li>
              <li>
                <strong className="text-foreground">Google Gemini</strong> —
                automated commit message and contract summary generation.
              </li>
              <li>
                <strong className="text-foreground">PostHog</strong> — product
                analytics, user identification, and cookies/localStorage
                persistence.
              </li>
              <li>
                <strong className="text-foreground">Anomalisa</strong> —
                application error tracking and diagnostics.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              5. Data storage and security
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Your data is stored using InstantDB and served via Vercel. We use
              industry-standard security measures to protect your information,
              including encrypted HTTPS connections and access controls.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              6. Your rights
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              You may request access to, correction of, or deletion of your
              personal data at any time by emailing{" "}
              <a
                href="mailto:uri.valevski@gmail.com"
                className="text-accent underline underline-offset-2 hover:opacity-70 transition-opacity"
              >
                uri.valevski@gmail.com
              </a>
              . You can also control browser cookies and localStorage through
              your browser settings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              7. Changes to this policy
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We may update this policy from time to time. We will notify you
              of any material changes by posting the updated policy on this
              page with a revised date.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold tracking-tight">
              8. Contact
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have questions about this privacy policy, please contact
              us at{" "}
              <a
                href="mailto:uri.valevski@gmail.com"
                className="text-accent underline underline-offset-2 hover:opacity-70 transition-opacity"
              >
                uri.valevski@gmail.com
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <footer className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-6 flex items-center gap-4 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Tract
          </Link>
          <Link
            href="/terms"
            className="hover:text-foreground transition-colors"
          >
            Terms
          </Link>
        </div>
      </footer>
    </div>
  );
}
