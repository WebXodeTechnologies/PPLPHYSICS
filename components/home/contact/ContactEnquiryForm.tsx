"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_INFO } from "@/config/site";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import {
  EXAM_OPTIONS,
  INITIAL_FORM_STATE,
  MODE_OPTIONS,
  type ContactFormState,
} from "./contact-data";

interface ContactEnquiryFormProps {
  sourcePage?: string;
}

export function ContactEnquiryForm({
  sourcePage = "Website",
}: ContactEnquiryFormProps) {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM_STATE);
  const [error, setError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const trimmedName = form.fullName.trim();
    const trimmedPhone = form.phone.trim();

    if (!trimmedName) {
      setError("Please enter the student or parent name.");
      return;
    }

    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          phone: trimmedPhone,
          targetExam: form.targetExam,
          learningMode: form.learningMode,
          message: form.message.trim(),
          sourcePage,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setError(
          data?.error ||
            "Could not send enquiry right now. Please try again or call us directly.",
        );
        return;
      }

      setIsSubmitted(true);
    } catch {
      setError(
        "Network error. Please check your connection or call us directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM_STATE);
    setError("");
    setIsSubmitted(false);
  };

  return (
    <div className="lg:col-span-7">
      <CornerAccentFrame active tone="dual" className="w-full">
        <div className="border border-navy/10 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8A5E00]">
                Quick Callback &amp; Demo Request
              </span>
              <h3 className="mt-0.5 text-xl font-extrabold tracking-tight text-black sm:text-2xl">
                Enquire About Physics Classes
              </h3>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-[#FFF9EB] px-3 py-1 text-xs font-bold text-black">
              <ShieldCheck className="h-4 w-4 text-navy" aria-hidden="true" />
              Response within 24 hrs
            </span>
          </div>

          {isSubmitted ? (
            <div
              role="status"
              aria-live="polite"
              className="my-5 rounded-2xl border border-gold/65 bg-[#FAF7EE] p-6 text-center sm:p-7"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-gold">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </span>
              <h4 className="mt-4 text-xl font-extrabold text-black">
                Enquiry Received, {form.fullName}!
              </h4>
              <p className="mx-auto mt-2 max-w-md text-sm font-medium leading-relaxed text-black/85">
                Thank you for reaching out regarding{" "}
                <strong className="text-navy">{form.targetExam}</strong> (
                {form.learningMode}). Our academic team will contact you shortly
                at <strong className="text-navy">{form.phone}</strong>.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-navy px-5 py-2.5 text-sm font-extrabold text-white transition-colors duration-150 hover:bg-[#0D3270] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-describedby={error ? "contact-form-error" : undefined}
              className="mt-5 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-xs font-extrabold uppercase tracking-wider text-black"
                  >
                    Student / Parent Name{" "}
                    <span className="text-[#8A5E00]">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    aria-invalid={Boolean(error && !form.fullName.trim())}
                    autoComplete="name"
                    placeholder="e.g., Aarav Sharma"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }))
                    }
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-black/15 bg-[#FFFDF7] px-3.5 text-sm font-medium text-black placeholder:text-black/45 focus:border-navy focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-extrabold uppercase tracking-wider text-black"
                  >
                    Phone / WhatsApp Number
                    <span className="text-[#8A5E00]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(
                      error && form.phone.replace(/\D/g, "").length < 10,
                    )}
                    autoComplete="tel"
                    placeholder="e.g., +91 98765 43210"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-black/15 bg-[#FFFDF7] px-3.5 text-sm font-medium text-black placeholder:text-black/45 focus:border-navy focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-gold"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-extrabold uppercase tracking-wider text-black">
                  Target Examination
                </span>
                <div
                  role="radiogroup"
                  aria-label="Target Examination"
                  className="mt-1.5 grid grid-cols-1 gap-2 sm:grid-cols-2"
                >
                  {EXAM_OPTIONS.map((exam) => {
                    const selected = form.targetExam === exam;
                    return (
                      <button
                        key={exam}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            targetExam: exam,
                          }))
                        }
                        className={`flex min-h-10 cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-extrabold transition-colors duration-150 sm:text-[13px] ${
                          selected
                            ? "border-navy bg-navy text-white"
                            : "border-black/12 bg-[#FFFDF7] text-black hover:border-gold"
                        }`}
                      >
                        <span>{exam}</span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            selected ? "bg-gold" : "bg-black/15"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-learning-mode"
                  className="block text-xs font-extrabold uppercase tracking-wider text-black"
                >
                  Preferred Learning Mode
                </label>
                <select
                  id="contact-learning-mode"
                  name="learningMode"
                  value={form.learningMode}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      learningMode: e.target.value,
                    }))
                  }
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-black/15 bg-[#FFFDF7] px-3.5 text-sm font-semibold text-black focus:border-navy focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-gold"
                >
                  {MODE_OPTIONS.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-extrabold uppercase tracking-wider text-black"
                >
                  Current Class &amp; Preparation Goal (Optional)
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={2}
                  placeholder="Share your class (Class 11, 12, or Repeater) and what support you're looking for..."
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-black/15 bg-[#FFFDF7] p-3 text-sm font-medium text-black placeholder:text-black/45 focus:border-navy focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-gold"
                />
              </div>

              {error && (
                <p
                  id="contact-form-error"
                  role="alert"
                  className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-800"
                >
                  {error}
                </p>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-navy px-6 py-3 text-sm font-extrabold tracking-wide text-white transition-colors duration-150 hover:bg-[#0D3270] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-65"
                >
                  <Send className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>
                    {isSubmitting
                      ? "Sending Enquiry..."
                      : "Request Free Academic Counselling"}
                  </span>
                </button>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-black/75">
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquare
                      className="h-3.5 w-3.5 text-navy"
                      aria-hidden="true"
                    />
                    Strictly academic guidance—no spam.
                  </span>

                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-1 font-bold text-navy underline-offset-2 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </form>
          )}
        </div>
      </CornerAccentFrame>
    </div>
  );
}
