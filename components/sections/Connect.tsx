"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { Handshake, Mic, Newspaper } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SITE } from "@/lib/constants";

type FormValues = {
  name: string;
  email: string;
  type: string;
  message: string;
};

const PATHWAYS = [
  {
    icon: Handshake,
    title: "Partnerships",
    body: "White-label, technology, or distribution. If you serve Indian small businesses and want a technology backbone, let's talk.",
  },
  {
    icon: Mic,
    title: "Speaking",
    body: "Keynotes, panels, workshops on AI, SaaS, Indian MSME opportunity, and building without VC. From operating experience, not slide decks.",
  },
  {
    icon: Newspaper,
    title: "Media & Press",
    body: "Interviews, podcasts, editorial features on Indian SaaS, bootstrapping, and what building for the 63 million looks like.",
  },
];

export function Connect() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (data: FormValues) => {
    const subject = encodeURIComponent(`[${data.type}] ${data.name}`);
    const body = encodeURIComponent(
      `From: ${data.name} <${data.email}>\nEnquiry: ${data.type}\n\n${data.message}`,
    );
    if (typeof window !== "undefined") {
      window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    }
    setSubmitted(true);
    reset();
  };

  return (
    <section
      id="connect"
      className="relative bg-bg-alt px-6 py-24 md:px-16 md:py-32 lg:px-28 lg:py-40"
    >
      <div className="mx-auto grid max-w-8xl gap-16 lg:grid-cols-2 lg:gap-24">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>Connect</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="display-section mt-6 text-text-primary"
          >
            I'm not hard to reach.
            <br />
            <span className="font-display italic font-light text-gold">
              I'm just busy building.
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-8 text-[16px] leading-[1.85] text-text-muted"
          >
            The fastest way to get to me is the right channel and a clear
            ask. Pick the one that fits.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10">
            <div className="text-[11px] uppercase tracking-label text-text-muted">
              Or just email directly
            </div>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-3 inline-block font-display text-3xl text-gold transition-colors hover:text-gold-light md:text-4xl"
            >
              {SITE.email}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={stagger}
          className="space-y-4"
        >
          {PATHWAYS.map((p) => (
            <motion.div
              variants={fadeUp}
              key={p.title}
              className="flex gap-5 border border-border-subtle bg-bg-card p-6"
            >
              <div className="flex h-10 w-10 flex-none items-center justify-center border border-gold/40 text-gold">
                <p.icon size={18} />
              </div>
              <div>
                <h3 className="font-display text-xl text-text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.7] text-text-muted">
                  {p.body}
                </p>
              </div>
            </motion.div>
          ))}

          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit(onSubmit)}
            className="mt-10 space-y-4 border border-border-subtle bg-bg-card p-6"
          >
            <h3 className="section-label">Send a Message</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Name"
                error={errors.name?.message}
                register={register("name", { required: "Required" })}
              />
              <Field
                label="Email"
                type="email"
                error={errors.email?.message}
                register={register("email", {
                  required: "Required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email",
                  },
                })}
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-label text-text-muted">
                Enquiry Type
              </label>
              <select
                {...register("type", { required: "Required" })}
                defaultValue=""
                className="mt-2 w-full border border-border-subtle bg-bg-primary px-4 py-3 text-[14px] text-text-primary focus:border-gold focus:outline-none"
              >
                <option value="" disabled>
                  Select…
                </option>
                <option value="Partnership">Partnership</option>
                <option value="Speaking">Speaking</option>
                <option value="Media">Media</option>
                <option value="Other">Other</option>
              </select>
              {errors.type && (
                <p className="mt-1 text-[11px] text-red-400/80">
                  {errors.type.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-label text-text-muted">
                Message
              </label>
              <textarea
                rows={4}
                {...register("message", { required: "Required" })}
                className="mt-2 w-full resize-none border border-border-subtle bg-bg-primary px-4 py-3 text-[14px] text-text-primary focus:border-gold focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-[11px] text-red-400/80">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gold px-6 py-3.5 text-[11px] font-medium uppercase tracking-label text-bg-primary transition-colors hover:bg-gold-light"
            >
              Send Message
            </button>

            {submitted && (
              <p className="text-[12px] text-gold">
                Your mail client should have opened. If not, email{" "}
                {SITE.email} directly.
              </p>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  error,
  register,
}: {
  label: string;
  type?: string;
  error?: string;
  register: UseFormRegisterReturn;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-label text-text-muted">
        {label}
      </label>
      <input
        type={type}
        {...register}
        className="mt-2 w-full border border-border-subtle bg-bg-primary px-4 py-3 text-[14px] text-text-primary focus:border-gold focus:outline-none"
      />
      {error && <p className="mt-1 text-[11px] text-red-400/80">{error}</p>}
    </div>
  );
}
