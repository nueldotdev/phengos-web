"use server";

import { headers } from "next/headers";

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: {
    name?: string;
    email?: string;
    message?: string;
  };
}

/**
 * Simple in-memory sliding-window rate limiter keyed by client IP.
 * Suitable for single-instance / low-traffic protection; swap for Upstash/Redis
 * if deploying across high-volume serverless regions.
 */
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = requestLog.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Server Action handling contact form submissions.
 *
 * Note: Per user request, `zod` and `resend` package integration has been left
 * unimplemented for now. Basic server-side validation, honeypot bot filtering,
 * and rate limiting are active; wire in `zod` and `Resend` here once installed.
 */
export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  // 1. Honeypot check: bots often fill hidden fields; silently succeed to avoid probing.
  const honeypot = String(formData.get("companyWebsite") ?? "").trim();
  if (honeypot.length > 0) {
    return {
      status: "success",
      message: "Thank you for reaching out.",
    };
  }

  // 2. Basic per-IP rate limit
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(clientIp)) {
    return {
      status: "error",
      message: "Too many requests. Please wait a minute before trying again.",
    };
  }

  // 3. Validate fields (ready to swap for a Zod schema when zod is installed)
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactActionState["fieldErrors"] = {};

  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Please enter your name (2–120 characters).";
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (message.length < 10 || message.length > 3000) {
    fieldErrors.message =
      "Please share a brief message (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please review the highlighted fields and try again.",
      fieldErrors,
    };
  }

  // 4. Placeholder until Resend (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) is wired in.
  return {
    status: "error",
    message:
      "Email delivery is not connected yet. Please reach us directly via WhatsApp or email while mail setup is completed.",
  };
}

