"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

type Fields = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", phone: "", email: "", message: "" };

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  const digits = fields.phone.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.phone = "Please enter a phone number with at least 10 digits.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (fields.message.trim().length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }
  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      confirmRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [submitted]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div
        ref={confirmRef}
        className="scroll-mt-36 rounded-sm border border-brass/30 bg-charcoal p-6"
        role="status"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
          Demo confirmation
        </p>
        <h2 className="mt-2 font-display text-2xl text-cream">
          This form does not send messages
        </h2>
        <p className="mt-3 text-sm leading-7 text-cream/80">
          Thank you for trying the demonstration form. To reach the shop, call{" "}
          <a href={SITE.phoneTel} className="font-semibold text-brass">
            {SITE.phoneDisplay}
          </a>{" "}
          or book on{" "}
          <a
            href={SITE.booksy}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brass"
          >
            Booksy
          </a>
          .
        </p>
        <button
          type="button"
          className="mt-5 inline-flex min-h-11 items-center rounded-sm border border-brass/50 px-4 text-sm text-cream"
          onClick={() => {
            setSubmitted(false);
            setFields(EMPTY);
            setErrors({});
          }}
        >
          Send another demo message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-sm border border-brass/20 bg-charcoal p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
        Demo contact form
      </p>
      <h2 className="mt-2 font-display text-2xl text-cream">Send a note</h2>
      <p className="mt-2 text-sm leading-6 text-cream/70">
        This form stays in the browser. It does not email the shop.
      </p>

      <div className="mt-5 grid gap-4">
        <Field
          id="name"
          label="Name"
          value={fields.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => setFields((prev) => ({ ...prev, name: value }))}
        />
        <Field
          id="phone"
          label="Phone"
          type="tel"
          value={fields.phone}
          error={errors.phone}
          autoComplete="tel"
          onChange={(value) => setFields((prev) => ({ ...prev, phone: value }))}
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={fields.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => setFields((prev) => ({ ...prev, email: value }))}
        />
        <div>
          <label htmlFor="message" className="block text-sm text-cream">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={fields.message}
            onChange={(event) =>
              setFields((prev) => ({ ...prev, message: event.target.value }))
            }
            className="mt-2 w-full rounded-sm border border-cream/15 bg-ink px-3 py-3 text-sm text-cream"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1 text-sm text-brass">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-brown px-5 text-sm font-semibold text-cream hover:bg-brown-hover sm:w-auto"
      >
        Submit demo form
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
}: {
  id: keyof Fields;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-cream">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-sm border border-cream/15 bg-ink px-3 text-sm text-cream"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-brass">
          {error}
        </p>
      ) : null}
    </div>
  );
}
