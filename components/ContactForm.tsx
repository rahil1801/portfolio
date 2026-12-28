"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { socials } from "@/data/portfolio";

// Mirrors the server-side schema in app/api/contact/route.ts, which trims before measuring.
const contactSchema = z.object({
  firstName: z.string().trim().min(2, "First Name must be at least 2 characters").max(100, "First Name too long"),
  lastName: z.string().trim().min(2, "Last Name must be at least 2 characters").max(100, "Last Name too long"),
  email: z.string().trim().email("Enter a valid email, like name@example.com").max(200, "Email too long"),
  subject: z.string().trim().min(5, "Subject must be at least 5 characters").max(200, "Subject too long"),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(5000, "Message too long"),
});

type ContactFormData = z.infer<typeof contactSchema>;
type Status = { ok: boolean; text: string };

const linkedin = socials.find((s) => s.label === "LinkedIn")!.href;

export default function ContactForm() {
  const [status, setStatus] = useState<Status | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { firstName: "", lastName: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => null);
      if (!res.ok) throw new Error(result?.message || "Failed to send");

      setStatus({ ok: true, text: "Message sent successfully. Thank you, I'll get back to you soon." });
      reset();
    } catch (e) {
      const reason = e instanceof Error && !(e instanceof TypeError) ? e.message : "The message could not be sent";
      setStatus({ ok: false, text: reason.replace(/\.$/, "") });
    }
  };

  const field = (name: keyof ContactFormData) => ({
    id: name,
    className: "field",
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-7">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <Field name="firstName" label="First Name" error={errors.firstName?.message}>
          <input {...field("firstName")} autoComplete="given-name" />
        </Field>
        <Field name="lastName" label="Last Name" error={errors.lastName?.message}>
          <input {...field("lastName")} autoComplete="family-name" />
        </Field>
      </div>
      <Field name="email" label="Email" error={errors.email?.message}>
        <input {...field("email")} type="email" autoComplete="email" placeholder="name@example.com" />
      </Field>
      <Field name="subject" label="Subject" error={errors.subject?.message}>
        <input {...field("subject")} placeholder="Project discussion" />
      </Field>
      <Field name="message" label="Message" error={errors.message?.message}>
        <textarea {...field("message")} rows={4} placeholder="Tell me about your project, or just say hello" />
      </Field>

      <button type="submit" disabled={isSubmitting} className="btn btn-solid w-full !min-h-14 !text-lg">
        {isSubmitting ? (
          <>
            Sending Message <LoaderCircle aria-hidden className="animate-spin" />
          </>
        ) : (
          <>
            Send Message <ArrowUpRight aria-hidden />
          </>
        )}
      </button>

      <div role="status" aria-live="polite">
        {status && (
          <p className={status.ok ? "text-gold" : "text-destructive"}>
            {status.text}
            {!status.ok && (
              <>
                {". You can also reach me on "}
                <a href={linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  LinkedIn
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-[0.95rem] text-smoke">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-[0.95rem] text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
