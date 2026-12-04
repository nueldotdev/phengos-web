"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitContactForm,
  type ContactActionState,
} from "@/src/actions/contact";
import { siteContent } from "@/src/content/site";

const initialState: ContactActionState = {
  status: "idle",
  message: "",
};

/**
 * Accessible enquiry form backed by the `submitContactForm` Server Action.
 * Includes a hidden honeypot field, inline field validation messages, and
 * polite screen-reader status announcements.
 */
export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  const { form: copy } = siteContent.contact;

  return (
    <div className="border-t-[3px] border-t-gold bg-white p-7 shadow-2xl shadow-navy-dark/40 sm:p-10">
      <h3 className="font-heading text-2xl font-medium text-navy">
        {copy.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{copy.subtitle}</p>

      <form
        ref={formRef}
        action={formAction}
        noValidate
        className="mt-7 space-y-5"
      >
        {/* Honeypot anti-spam field — hidden from sighted and assistive users */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="companyWebsite">Company website</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-navy"
          >
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={copy.namePlaceholder}
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={
              state.fieldErrors?.name ? "contact-name-error" : undefined
            }
            disabled={isPending}
            className="mt-2 block w-full rounded-sm border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted/60 transition-colors focus:border-navy disabled:cursor-not-allowed disabled:bg-ivory/60"
          />
          {state.fieldErrors?.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {state.fieldErrors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-navy"
          >
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={copy.emailPlaceholder}
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={
              state.fieldErrors?.email ? "contact-email-error" : undefined
            }
            disabled={isPending}
            className="mt-2 block w-full rounded-sm border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted/60 transition-colors focus:border-navy disabled:cursor-not-allowed disabled:bg-ivory/60"
          />
          {state.fieldErrors?.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {state.fieldErrors.email}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-navy"
          >
            {copy.messageLabel}
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            placeholder={copy.messagePlaceholder}
            aria-invalid={Boolean(state.fieldErrors?.message)}
            aria-describedby={
              state.fieldErrors?.message ? "contact-message-error" : undefined
            }
            disabled={isPending}
            className="mt-2 block w-full resize-y rounded-sm border border-navy/20 bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-muted/60 transition-colors focus:border-navy disabled:cursor-not-allowed disabled:bg-ivory/60"
          />
          {state.fieldErrors?.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {state.fieldErrors.message}
            </p>
          )}
        </div>

        {/* Submission status banner */}
        <div aria-live="polite" aria-atomic="true">
          {state.status === "success" && (
            <div
              role="status"
              className="rounded-sm border border-emerald-800/20 bg-emerald-50 px-4 py-3 text-sm text-emerald-950"
            >
              <p className="font-semibold">{copy.successTitle}</p>
              <p className="mt-1 text-emerald-900">{copy.successBody}</p>
            </div>
          )}

          {state.status === "error" && state.message && (
            <div
              role="alert"
              className="rounded-sm border border-red-800/20 bg-red-50 px-4 py-3 text-sm text-red-900"
            >
              {state.message}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-full items-center justify-center rounded-sm bg-navy px-6 py-3.5 text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:bg-navy-dark disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isPending ? copy.submittingLabel : copy.submitLabel}
        </button>
      </form>
    </div>
  );
}

