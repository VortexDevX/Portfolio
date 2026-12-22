"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { profile } from "../data/experience";
import useContactForm from "../hooks/useContactForm";

export default function ContactSection() {
  const { status, handleSubmit } = useContactForm();
  const [copyState, setCopyState] = useState("idle");
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const copyEmail = useCallback(async () => {
    try {
      if (!navigator?.clipboard?.writeText) {
        setCopyState("error");
      } else {
        await navigator.clipboard.writeText(profile.email);
        setCopyState("copied");
      }
    } catch {
      setCopyState("error");
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyState("idle"), 2400);
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1320px] scroll-mt-20 border-t border-line px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2
            id="contact-heading"
            className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-ink"
          >
            Get in touch
          </h2>
          <p className="mt-4 max-w-[42ch] text-pretty text-base leading-[1.65] text-ink-secondary">
            Interested in discussing internships, engineering roles, or software
            projects? Email me directly or send a message using the form.
          </p>

          <div className="mt-8">
            <p className="text-sm font-medium text-ink-muted">Direct email</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center break-all text-base font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent motion-reduce:transition-none"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-subtle px-3.5 text-sm font-medium text-ink transition-all duration-200 hover:bg-[#E2DFD7] active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none"
              >
                {copyState === "copied" ? (
                  <Check aria-hidden="true" className="h-4 w-4 text-accent" />
                ) : (
                  <Copy aria-hidden="true" className="h-4 w-4 text-ink-muted" />
                )}
                <span aria-live="polite">
                  {copyState === "copied"
                    ? "Copied"
                    : copyState === "error"
                      ? "Copy failed"
                      : "Copy"}
                </span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-subtle px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-[#E2DFD7] motion-reduce:transition-none"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink motion-reduce:transition-none motion-reduce:transform-none"
              />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-subtle px-4 text-sm font-medium text-ink transition-colors duration-200 hover:bg-[#E2DFD7] motion-reduce:transition-none"
            >
              <span>GitHub</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink motion-reduce:transition-none motion-reduce:transform-none"
              />
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-medium text-surface transition-colors duration-200 hover:bg-[#2A2A27] motion-reduce:transition-none"
            >
              <span>Resume PDF</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
              />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-surface p-6 shadow-plate ring-1 ring-line sm:p-8"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-name"
                  className="text-sm font-medium text-ink"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Your name"
                  className="min-h-[44px] rounded-lg border border-line-strong bg-canvas/50 px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/70 transition-colors duration-150 focus:border-accent focus:bg-surface focus:outline-none motion-reduce:transition-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="contact-email"
                  className="text-sm font-medium text-ink"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={120}
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="min-h-[44px] rounded-lg border border-line-strong bg-canvas/50 px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted/70 transition-colors duration-150 focus:border-accent focus:bg-surface focus:outline-none motion-reduce:transition-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <label
                htmlFor="contact-message"
                className="text-sm font-medium text-ink"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                placeholder="Tell me about the role or project."
                className="rounded-lg border border-line-strong bg-canvas/50 px-3.5 py-3 text-base text-ink placeholder:text-ink-muted/70 transition-colors duration-150 focus:border-accent focus:bg-surface focus:outline-none resize-y motion-reduce:transition-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-ink px-5 text-sm font-medium text-surface transition-all duration-200 hover:bg-[#2A2A27] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none motion-reduce:transform-none"
              >
                <Send aria-hidden="true" className="h-4 w-4" />
                <span>
                  {status === "sending" ? "Sending..." : "Send message"}
                </span>
              </button>

              <p
                role="status"
                aria-live="polite"
                className={`text-sm font-medium ${status === "sent"
                    ? "text-accent"
                    : status === "error"
                      ? "text-[#991B1B]"
                      : "text-ink-muted"
                  }`}
              >
                {status === "sent" && "Message delivered. Thank you."}
                {status === "error" &&
                  "Could not send message. Please email directly."}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
