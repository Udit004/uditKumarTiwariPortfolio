"use client";
import React, { useState, useCallback, memo } from "react";
import {
  Mail,
  User,
  MessageSquare,
  Send,
  Linkedin,
  Github,
  Instagram,
  Sparkles,
  Lock,
  Tag,
} from "lucide-react";
import SectionHeader from "./projectSection/SectionHeader";

// Icon lookup so data arrays can stay plain/serializable
const iconMap = {
  Mail,
  Linkedin,
  Github,
  Instagram,
};

/* ------------------------------------------------------------------ */
/*  Social links                                                      */
/* ------------------------------------------------------------------ */
const SocialDivider = memo(() => (
  <div className="my-8 sm:my-10 flex items-center gap-3">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
    <span className="h-1 w-1 rounded-full bg-purple-400" />
    <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gray-300">
      Connect With Me
    </span>
    <span className="h-1 w-1 rounded-full bg-purple-400" />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
  </div>
));
SocialDivider.displayName = "SocialDivider";

const SocialGrid = memo(({ contactIcons }) => (
  <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
    {contactIcons.map((item) => {
      const Icon = iconMap[item.icon];
      return (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className="group flex flex-col items-center justify-center gap-1 sm:gap-2 rounded-xl sm:rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] active:scale-95"
        >
          <div
            className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} shadow-md transition-transform duration-300 group-hover:scale-110`}
          >
            <Icon className="h-5 w-5 text-white" />
          </div>
          <p className="hidden sm:block text-sm font-semibold text-white leading-tight">
            {item.label}
          </p>
          <p className="hidden sm:block text-xs text-gray-400">
            {item.subtitle}
          </p>
        </a>
      );
    })}
  </div>
));
SocialGrid.displayName = "SocialGrid";

/* ------------------------------------------------------------------ */
/*  Message form field                                                */
/* ------------------------------------------------------------------ */
const FormField = memo(
  ({ id, name, type = "text", icon: Icon, placeholder, value, onChange, textarea }) => {
    const sharedClasses =
      "w-full rounded-xl border border-white/10 bg-white/[0.03] py-3 pl-11 pr-4 text-sm sm:text-base text-white placeholder-gray-500 transition-all duration-300 hover:border-white/20 focus:border-purple-500/60 focus:outline-none focus:ring-2 focus:ring-purple-500/40";

    return (
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-gray-500" />
        {textarea ? (
          <textarea
            id={id}
            name={name}
            required
            rows={4}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`${sharedClasses} resize-none pt-3.5`}
          />
        ) : (
          <input
            id={id}
            name={name}
            type={type}
            required
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={sharedClasses}
          />
        )}
      </div>
    );
  }
);
FormField.displayName = "FormField";

/* ------------------------------------------------------------------ */
/*  Main component                                                    */
/* ------------------------------------------------------------------ */
const ContactClient = ({ contactIcons }) => {
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false,
  });

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false });
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setStatus({ loading: false, success: true, error: false });
      setFormData({ user_name: "", user_email: "", subject: "", message: "" });
    } catch (error) {
      setStatus({ loading: false, success: false, error: true });
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Centered section header matching other sections */}
      <SectionHeader
        eyebrow="LET'S TALK"
        title="Let's"
        highlight="Connect"
        subtitle="Have a project in mind or just want to say hello? I'm always open to discussing new ideas, collaborations, or opportunities."
      />

      {/* Centered form card + social links below */}
      <div className="w-full max-w-2xl mx-auto">
        <div className="group relative rounded-2xl sm:rounded-3xl p-[1.5px] transition-all duration-500 hover:-translate-y-1 shadow-2xl shadow-black/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(168,85,247,0.18)]">
          {/* Outer soft glow from the 2 opposite clockwise sweeps */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden opacity-75 blur-md">
            <div
              className="absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 60deg, rgba(168,85,247,0.9) 85deg, rgba(34,211,238,0.95) 95deg, transparent 120deg, transparent 240deg, rgba(236,72,153,0.9) 265deg, rgba(168,85,247,0.95) 275deg, transparent 300deg, transparent 360deg)",
              }}
            />
          </div>

          {/* Crisp 1.5px border with 2 opposite clockwise rotating sweeps */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden bg-white/10">
            <div
              className="absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 65deg, rgba(168,85,247,0.95) 88deg, rgba(34,211,238,1) 95deg, transparent 115deg, transparent 245deg, rgba(236,72,153,0.95) 268deg, rgba(168,85,247,1) 275deg, transparent 295deg, transparent 360deg)",
              }}
            />
          </div>

          <div className="relative overflow-hidden rounded-[calc(1rem-1.5px)] sm:rounded-[calc(1.5rem-1.5px)] bg-[#080414]/95 p-6 sm:p-8 backdrop-blur-xl">
          {/* Ambient interactive gradient glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-purple-500/20 via-fuchsia-500/10 to-transparent blur-3xl transition-all duration-700 ease-out group-hover:scale-125 group-hover:opacity-100 opacity-40" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-gradient-to-tr from-blue-500/15 via-purple-500/10 to-transparent blur-3xl transition-all duration-700 ease-out group-hover:scale-125 group-hover:opacity-100 opacity-30" />

          <div className="relative z-10 mb-6 sm:mb-8 flex items-center gap-4">
            <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-purple-400/40 bg-gradient-to-br from-purple-500/20 to-blue-500/20 transition-all duration-500 group-hover:scale-105 group-hover:border-purple-400/70 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.35)]">
              <Send className="h-6 w-6 sm:h-7 sm:w-7 text-purple-300 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-purple-400 transition-all duration-500 group-hover:scale-125 group-hover:bg-purple-300" />
              <span className="absolute -bottom-0.5 -left-0.5 h-1 w-1 rounded-full bg-blue-400 transition-all duration-500 group-hover:scale-125 group-hover:bg-blue-300" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-purple-100">
                Send a Message
              </h3>
              <p className="text-sm sm:text-base text-gray-400">
                I&apos;d love to{" "}
                <span className="text-blue-400">hear from you!</span>
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
            <FormField
              id="user_name"
              name="user_name"
              icon={User}
              placeholder="Your Name"
              value={formData.user_name}
              onChange={handleChange}
            />
            <FormField
              id="user_email"
              name="user_email"
              type="email"
              icon={Mail}
              placeholder="Your Email"
              value={formData.user_email}
              onChange={handleChange}
            />
            <FormField
              id="subject"
              name="subject"
              icon={Tag}
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />
            <FormField
              id="message"
              name="message"
              icon={MessageSquare}
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              textarea
            />

            {status.success && (
              <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 sm:p-4 text-green-300">
                <div className="flex items-center text-sm sm:text-base">
                  <span className="mr-2 h-2 w-2 rounded-full bg-green-400" />
                  Message sent successfully! I&apos;ll get back to you soon.
                </div>
              </div>
            )}
            {status.error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 sm:p-4 text-red-300">
                <div className="flex items-center text-sm sm:text-base">
                  <span className="mr-2 h-2 w-2 rounded-full bg-red-400" />
                  Failed to send message. Please try again later.
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={status.loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-3.5 sm:py-4 font-semibold text-white shadow-lg shadow-purple-500/20 transition-all duration-300 hover:scale-[1.01] hover:from-purple-500 hover:to-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {status.loading ? (
                <>
                  <span className="h-4 w-4 sm:h-5 sm:w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span>Send Message</span>
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 opacity-80" />
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-gray-400">
              <Lock className="h-3.5 w-3.5" />
              Your information is safe with me. I respect your{" "}
              <a href="#" className="text-blue-400 hover:underline">
                privacy
              </a>
              .
            </p>
          </form>
          </div>
        </div>

        {/* Social links placed below the form card */}
        <SocialDivider />
        <SocialGrid contactIcons={contactIcons} />
      </div>
    </div>
  );
};

export default ContactClient;
