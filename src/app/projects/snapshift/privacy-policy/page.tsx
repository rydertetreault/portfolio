import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "SnapShift Privacy Policy | Ryder Tetreault",
  description:
    "Privacy Policy for SnapShift, a mobile schedule management app.",
};

export default function SnapShiftPrivacyPolicy() {
  return (
    <main className="relative min-h-screen text-foreground bg-background">
      {/* Diagonal gradient bands */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-full left-[10%] w-[300px] h-[300%]"
          style={{
            transform: "rotate(-38deg)",
            background:
              "linear-gradient(90deg, transparent, rgba(163,230,53,0.05), transparent)",
          }}
        />
        <div
          className="absolute -top-full right-[20%] w-[220px] h-[300%]"
          style={{
            transform: "rotate(-38deg)",
            background:
              "linear-gradient(90deg, transparent, rgba(163,230,53,0.035), transparent)",
          }}
        />
        <div
          className="absolute -top-full left-[30%] w-px h-[300%]"
          style={{
            transform: "rotate(-38deg)",
            background:
              "linear-gradient(180deg, transparent 10%, rgba(163,230,53,0.20) 50%, transparent 90%)",
          }}
        />
        <div
          className="absolute -top-full right-[35%] w-px h-[300%]"
          style={{
            transform: "rotate(-38deg)",
            background:
              "linear-gradient(180deg, transparent 15%, rgba(163,230,53,0.12) 50%, transparent 85%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
        {/* Back link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-text-faint hover:text-accent transition-colors mb-12"
        >
          <ArrowLeft size={16} />
          All projects
        </Link>

        {/* Header */}
        <FadeIn className="space-y-4 mb-12">
          <span className="text-[11px] tracking-[0.25em] text-text-faint uppercase">
            SnapShift
          </span>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Privacy Policy
          </h1>

          <p className="text-text-muted text-sm">
            Effective Date: December 9, 2026
          </p>
        </FadeIn>

        <div className="h-px w-full bg-border-theme mb-12" />

        {/* Policy sections */}
        <div className="space-y-16">
          <FadeIn delay={0.05} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              INTRODUCTION
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>SnapShift is a personal schedule app. You can snap or upload a photo of a work schedule, paste or type text, or ask for changes in plain language, and SnapShift turns it into events on your calendar. This policy explains what information the app handles, where it goes, and why.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.075} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              THE SHORT VERSION
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>SnapShift has no accounts, no ads, no analytics, and no tracking. We don’t sell or rent your information. Your schedule lives on your phone. It only leaves your phone when you use a feature that needs it: AI reading and requests, or sending feedback. Each of those is described below.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              INFORMATION STORED ON YOUR DEVICE
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>Your events, jobs, categories, colors and settings are stored in local app storage on your device. We don’t operate a database of user schedules. Deleting the app deletes this data.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.125} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              AI FEATURES
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>Reading a schedule photo or screenshot, reading text you paste or type, and requests like “I’m off Friday” use AI. Before the first AI request, SnapShift asks for your permission. If you choose “Not now”, nothing is sent, and you can still add events yourself. You can turn AI features off at any time in Settings.</p>
              <p>When you use an AI feature, SnapShift sends what you provided (the photo or text), the names of your jobs (so shifts can be matched to them), and, for requests that change your schedule, the SnapShift events the request may affect. Events read from your iPhone Calendar or Canvas are never included.</p>
              <p>This content goes to SnapShift’s server, which forwards it to OpenRouter, which routes it to Anthropic’s Claude model to produce the result. SnapShift’s server does not keep the photo, the text, or the result after the response is returned, and it is never used for advertising. OpenRouter and Anthropic process requests under their own privacy policies and terms.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              FEEDBACK
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>If you send feedback from the app, your message, the email address you provide (optional), and basic app details (app version, platform and OS version) are emailed to the developer using Resend. Feedback is kept only as long as needed to respond to it.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.175} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              SHARED LINKS FROM EARLIER VERSIONS
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>Earlier versions of SnapShift could share a week through a link. When you created one, a copy of what you chose to share (your display name, your shifts and their labels, and busy times for other events without their titles) was stored on SnapShift&apos;s server and deleted automatically after 30 days. Anyone with the link could view it. The current version doesn&apos;t include sharing.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              TECHNICAL DATA
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>To keep free AI usage fair, SnapShift’s server counts requests per app install and per IP address. The app sends a random identifier created when SnapShift is installed. It isn’t linked to your identity and isn’t used to track you. These counters are short-lived.</p>
              <p>SnapShift may send crash reports through Sentry so bugs can be fixed. Crash reports include technical details such as the error, device model, OS and app version, and are configured not to include personal information.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.225} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              PHOTOS AND THE CAMERA
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>If you allow camera access or pick a photo, SnapShift uses only the photo you take or choose, to read the schedule in it. The app doesn’t browse or upload other photos, and it doesn’t save photos to your library.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.25} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              IPHONE CALENDAR AND CANVAS
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>If you give SnapShift access to your iPhone Calendar, it reads events from the calendars you select. These events stay on your device and are never sent anywhere, including to AI features. If you turn on saving to iPhone Calendar, SnapShift writes your events to a calendar named “SnapShift”, which you can delete at any time in the Calendar app. You can revoke access in iPhone Settings.</p>
              <p>If you connect Canvas, your Canvas calendar feed link is stored on your device, and the app downloads the feed directly from your school’s Canvas server.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.275} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              SERVICE PROVIDERS
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>SnapShift relies on these providers, only for the purposes above: Vercel (hosts SnapShift’s server), OpenRouter and Anthropic (AI processing), Upstash (stores usage counters and shared links from earlier versions), Resend (delivers feedback emails), and Sentry (crash reports).</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              CHILDREN’S PRIVACY
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>SnapShift is not directed to children under 13, and we don’t knowingly collect information from children under 13. If you believe a child has provided information through the app, contact us so we can address it.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.325} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              CHANGES TO THIS POLICY
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <div className="space-y-4 text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              <p>We may update this policy from time to time. Changes will be posted at this URL with a new effective date at the top.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.35} className="space-y-4">
            <h2 className="text-sm text-text-faint tracking-[0.35em]">
              CONTACT
            </h2>
            <div className="h-px w-full bg-border-theme" />
            <p className="text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              If you have any questions about this Privacy Policy, you can reach
              the developer at:
            </p>
            <p className="text-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
              Ryder Tetreault
              <br />
              <a
                href="mailto:rydertetreault@gmail.com"
                className="text-accent hover:text-accent-hover transition-colors"
              >
                rydertetreault@gmail.com
              </a>
            </p>
          </FadeIn>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-border-theme">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-text-faint hover:text-accent transition-colors"
          >
            <ArrowLeft size={16} />
            Back to all projects
          </Link>
        </div>
      </div>
    </main>
  );
}
