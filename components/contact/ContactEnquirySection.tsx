"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CornerAccentFrame } from "@/components/motion/CornerAccentFrame";
import { WorldDotMapAnimation } from "./WorldDotMapAnimation";
import {
  INTERESTED_COURSES,
  LEARNING_MODES,
  type InterestedCourse,
  type LearningMode,
} from "./contact-content";

function mapProgramParamToCourse(param: string | null): InterestedCourse {
  if (param === "jee-main-physics") return "JEE Main";
  if (param === "jee-advanced-physics") return "JEE Advanced";
  return "NEET";
}

export function ContactEnquirySection() {
  const searchParams = useSearchParams();

  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [interestedCourse, setInterestedCourse] = useState<InterestedCourse>(
    () => mapProgramParamToCourse(searchParams.get("program")),
  );
  const [learningMode, setLearningMode] = useState<LearningMode>("Online");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    studentName: string;
    course: InterestedCourse;
    mode: LearningMode;
  } | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!studentName.trim()) {
      setErrorMessage("Please enter the student name.");
      return;
    }

    if (!mobileNumber.trim()) {
      setErrorMessage("Please enter a mobile number.");
      return;
    }

    setSubmittedData({
      studentName: studentName.trim(),
      course: interestedCourse,
      mode: learningMode,
    });
  };

  return (
    <section
      id="send-enquiry"
      aria-labelledby="send-enquiry-heading"
      className="bg-white py-14 sm:py-18 lg:py-22"
    >
      <Container>
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* LEFT COLUMN: Animated Connecting-Dots World Map */}
            <div className="min-w-0 lg:col-span-5">
              <WorldDotMapAnimation />
            </div>

            {/* RIGHT COLUMN: Premium Send Us an Enquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <CornerAccentFrame active tone="dual" className="h-full w-full">
                <div className="relative flex h-full flex-col justify-between bg-linear-to-b from-[#FAF7EE] via-[#FFFDF8] to-white p-6 sm:p-8 lg:p-10">
                  <div>
                    <div className="border-b border-navy/10 pb-5">
                      <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-[#8A5E00]">
                        Admissions &amp; Course Enquiry
                      </span>
                      <h2
                        id="send-enquiry-heading"
                        className="mt-1 text-2xl font-black tracking-tight text-navy sm:text-3xl"
                      >
                        Send Us an Enquiry
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-navy/80">
                        Have questions about our courses? Fill out the enquiry
                        form and our team will get in touch with you.
                      </p>
                    </div>

                    {submittedData && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-700/30 bg-emerald-50 p-4 text-emerald-950"
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                            aria-hidden="true"
                          />
                          <p className="text-sm font-medium">
                            Thank you,{" "}
                            <strong>{submittedData.studentName}</strong>. Your
                            enquiry for <strong>{submittedData.course}</strong>{" "}
                            (<strong>{submittedData.mode}</strong>) has been
                            received. Our team will contact you shortly.
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSubmittedData(null)}
                          className="min-h-11 shrink-0 cursor-pointer rounded-xl border border-emerald-800/20 bg-white px-3.5 text-xs font-extrabold text-emerald-950 transition-colors hover:bg-emerald-100"
                        >
                          Send Another
                        </button>
                      </div>
                    )}

                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      className="mt-6 space-y-5"
                    >
                      {errorMessage && (
                        <div
                          role="alert"
                          className="rounded-xl border border-rose-700/30 bg-rose-50 px-4 py-3 text-sm font-bold text-rose-900"
                        >
                          {errorMessage}
                        </div>
                      )}

                      {/* Student Name & Parent Name */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="enquiry-student-name"
                            className="block text-xs font-extrabold uppercase tracking-wider text-navy"
                          >
                            Student Name *
                          </label>
                          <input
                            id="enquiry-student-name"
                            name="studentName"
                            type="text"
                            autoComplete="name"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                            placeholder="Enter student name"
                            className="mt-2 min-h-11 w-full rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-2xs placeholder:text-navy/45 focus:border-gold focus:outline-2 focus:outline-offset-1 focus:outline-gold"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-parent-name"
                            className="block text-xs font-extrabold uppercase tracking-wider text-navy"
                          >
                            Parent Name
                          </label>
                          <input
                            id="enquiry-parent-name"
                            name="parentName"
                            type="text"
                            value={parentName}
                            onChange={(e) => setParentName(e.target.value)}
                            placeholder="Enter parent name"
                            className="mt-2 min-h-11 w-full rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-2xs placeholder:text-navy/45 focus:border-gold focus:outline-2 focus:outline-offset-1 focus:outline-gold"
                          />
                        </div>
                      </div>

                      {/* Mobile Number & Email Address */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="enquiry-mobile"
                            className="block text-xs font-extrabold uppercase tracking-wider text-navy"
                          >
                            Mobile Number *
                          </label>
                          <input
                            id="enquiry-mobile"
                            name="mobileNumber"
                            type="tel"
                            autoComplete="tel"
                            value={mobileNumber}
                            onChange={(e) => setMobileNumber(e.target.value)}
                            placeholder="Enter mobile number"
                            className="mt-2 min-h-11 w-full rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-2xs placeholder:text-navy/45 focus:border-gold focus:outline-2 focus:outline-offset-1 focus:outline-gold"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-email"
                            className="block text-xs font-extrabold uppercase tracking-wider text-navy"
                          >
                            Email Address
                          </label>
                          <input
                            id="enquiry-email"
                            name="emailAddress"
                            type="email"
                            autoComplete="email"
                            value={emailAddress}
                            onChange={(e) => setEmailAddress(e.target.value)}
                            placeholder="Enter email address"
                            className="mt-2 min-h-11 w-full rounded-xl border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-2xs placeholder:text-navy/45 focus:border-gold focus:outline-2 focus:outline-offset-1 focus:outline-gold"
                          />
                        </div>
                      </div>

                      {/* Interested Course & Learning Mode */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <fieldset>
                          <legend className="text-xs font-extrabold uppercase tracking-wider text-navy">
                            Interested Course
                          </legend>
                          <div className="mt-2 grid grid-cols-3 gap-2">
                            {INTERESTED_COURSES.map((course) => {
                              const active = interestedCourse === course;
                              return (
                                <button
                                  key={course}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setInterestedCourse(course)}
                                  className={`min-h-11 cursor-pointer rounded-xl border px-2.5 py-2 text-xs font-extrabold transition-all duration-150 ${
                                    active
                                      ? "border-navy bg-navy text-gold shadow-xs"
                                      : "border-navy/20 bg-white text-navy hover:border-gold hover:bg-[#FFF9EB]"
                                  }`}
                                >
                                  {course}
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>

                        <fieldset>
                          <legend className="text-xs font-extrabold uppercase tracking-wider text-navy">
                            Learning Mode
                          </legend>
                          <div className="mt-2 grid grid-cols-2 gap-2">
                            {LEARNING_MODES.map((mode) => {
                              const active = learningMode === mode;
                              return (
                                <button
                                  key={mode}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setLearningMode(mode)}
                                  className={`min-h-11 cursor-pointer rounded-xl border px-3 py-2 text-xs font-extrabold transition-all duration-150 sm:text-sm ${
                                    active
                                      ? "border-navy bg-navy text-gold shadow-xs"
                                      : "border-navy/20 bg-white text-navy hover:border-gold hover:bg-[#FFF9EB]"
                                  }`}
                                >
                                  {mode}
                                </button>
                              );
                            })}
                          </div>
                        </fieldset>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="enquiry-message"
                          className="block text-xs font-extrabold uppercase tracking-wider text-navy"
                        >
                          Message
                        </label>
                        <textarea
                          id="enquiry-message"
                          name="message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your current class, target exam year, or questions..."
                          className="mt-2 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-sm font-semibold text-navy shadow-2xs placeholder:text-navy/45 focus:border-gold focus:outline-2 focus:outline-offset-1 focus:outline-gold"
                        />
                      </div>

                      {/* Submit CTA */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <button
                          type="submit"
                          className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-navy px-7 py-3 text-sm font-extrabold text-gold shadow-sm transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-[#0D3270] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                          <Send className="h-4 w-4" aria-hidden="true" />
                          <span>Submit Enquiry</span>
                        </button>

                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75">
                          <ShieldCheck
                            className="h-4 w-4 text-[#8A5E00]"
                            aria-hidden="true"
                          />
                          <span>
                            Your details stay private with PPL Physics
                          </span>
                        </span>
                      </div>
                    </form>
                  </div>
                </div>
              </CornerAccentFrame>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
