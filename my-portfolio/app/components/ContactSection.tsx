"use client";

import React, { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { IconCheck, IconLocation, IconMail, IconPhone } from "./Icons";
import SectionTitle from "./SectionTitle";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and project or role details.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  return (
    <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-16">
      <SectionTitle
        title="Get in Touch"
        subtitle="Available for Senior Mobile Architect, Principal Android, and Cross-Functional Leadership engagements"
      />

      {/* Cavani 3-Card Contact Info Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        <div className="bg-white border border-black/[0.06] p-6 text-center flex flex-col items-center">
          <div className="w-10 h-10 bg-[#F6FBFF] border border-black/[0.08] flex items-center justify-center text-[#333333] mb-3">
            <IconLocation className="w-4 h-4" />
          </div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-1">
            Location
          </h3>
          <p className="text-sm text-[#7D7789]">{PROFILE.location}</p>
        </div>

        <a
          href={`mailto:${PROFILE.email}`}
          className="bg-white border border-black/[0.06] p-6 text-center flex flex-col items-center hover:border-[#333333] transition-colors"
        >
          <div className="w-10 h-10 bg-[#F6FBFF] border border-black/[0.08] flex items-center justify-center text-[#333333] mb-3">
            <IconMail className="w-4 h-4" />
          </div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-1">
            Email
          </h3>
          <p className="text-sm text-[#7D7789] break-all">{PROFILE.email}</p>
        </a>

        <a
          href={`tel:${PROFILE.phone}`}
          className="bg-white border border-black/[0.06] p-6 text-center flex flex-col items-center hover:border-[#333333] transition-colors"
        >
          <div className="w-10 h-10 bg-[#F6FBFF] border border-black/[0.08] flex items-center justify-center text-[#333333] mb-3">
            <IconPhone className="w-4 h-4" />
          </div>
          <h3 className="font-heading text-xs font-bold uppercase tracking-widest text-[#333333] mb-1">
            Phone
          </h3>
          <p className="text-sm text-[#7D7789]">{PROFILE.phone}</p>
        </a>
      </div>

      {/* Contact Form + Global Availability Card */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <div className="xl:col-span-7 bg-white border border-black/[0.06] p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 space-y-4">
              <div className="w-12 h-12 bg-[#333333] text-white flex items-center justify-center">
                <IconCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[#333333]">
                Message Ready to Send
              </h3>
              <p className="text-sm text-[#7D7789] leading-relaxed">
                Thank you, <span className="font-semibold text-[#333333]">{name}</span>. Since this is a static portfolio, click below to dispatch your message directly via your email client, or reach out anytime at{" "}
                <a href={`mailto:${PROFILE.email}`} className="underline text-[#333333]">
                  {PROFILE.email}
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-block bg-[#333333] text-white border-2 border-[#333333] px-6 py-2.5 text-sm font-heading font-medium hover:bg-transparent hover:text-[#333333] transition-colors"
                >
                  Open in Email Client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="px-6 py-2.5 text-sm font-heading font-medium border border-black/20 text-[#333333] hover:bg-[#F6FBFF] transition-colors cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 px-3 py-2">
                  {error}
                </p>
              )}

              <div>
                <label htmlFor="contact-name" className="sr-only">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F6FBFF] border border-black/[0.08] px-4 py-3.5 text-sm text-[#333333] placeholder:text-[#7D7789] focus:outline-none focus:border-[#333333] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F6FBFF] border border-black/[0.08] px-4 py-3.5 text-sm text-[#333333] placeholder:text-[#7D7789] focus:outline-none focus:border-[#333333] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your mobile architecture initiative, engineering team, or role..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#F6FBFF] border border-black/[0.08] px-4 py-3.5 text-sm text-[#333333] placeholder:text-[#7D7789] focus:outline-none focus:border-[#333333] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-[#333333] text-white border-2 border-[#333333] px-8 py-3.5 text-sm font-heading font-medium hover:bg-transparent hover:text-[#333333] transition-all duration-300 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        <div className="xl:col-span-5 bg-white border border-black/[0.06] p-6 sm:p-8 space-y-5">
          <div>
            <span className="inline-block px-3 py-1 bg-[#333333] text-white text-[11px] font-heading font-semibold uppercase tracking-widest mb-3">
              International Mobility
            </span>
            <h3 className="font-heading text-lg font-semibold text-[#333333]">
              India, France &amp; EU Ready
            </h3>
            <p className="mt-2 text-sm text-[#7D7789] leading-relaxed">
              M.Sc. graduate from ISEP Paris with prior engineering experience in France and international client delivery. Holding an active{" "}
              <span className="font-semibold text-[#333333]">{PROFILE.visaStatus}</span>.
            </p>
          </div>

          <div className="pt-4 border-t border-black/[0.08] space-y-2.5 text-sm">
            <div className="flex justify-between gap-2">
              <span className="font-heading font-semibold text-[#333333]">Base Hubs:</span>
              <span className="text-[#7D7789]">Chennai &amp; Bangalore, IN</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="font-heading font-semibold text-[#333333]">Languages:</span>
              <span className="text-[#7D7789]">English, French (DELF A2)</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="font-heading font-semibold text-[#333333]">Certifications:</span>
              <span className="text-[#7D7789] text-right">TOGAF, AWS &amp; GCP (In Progress)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
