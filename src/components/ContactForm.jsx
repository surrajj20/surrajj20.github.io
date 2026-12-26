"use client";

import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa6";
import { profile } from "@/data/profile";
import ExternalLink from "./ExternalLink";

const required = (message) => (value) => (value ? "" : message);

const FIELDS = [
  { name: "name", label: "Name", autoComplete: "name", validate: required("Please enter your name.") },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    validate: (value) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter a valid email address.",
  },
  { name: "subject", label: "Subject", autoComplete: "off", validate: required("Please enter a subject.") },
  {
    name: "message",
    label: "Message",
    multiline: true,
    validate: (value) => (value.length >= 10 ? "" : "Message should be at least 10 characters."),
  },
];

/** The same prefilled message, for Gmail in the browser and for a mail app. */
function mailLinks({ name, email, subject, message }) {
  const su = encodeURIComponent(subject);
  const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${su}&body=${body}`,
    app: `mailto:${profile.email}?subject=${su}&body=${body}`,
  };
}

/**
 * The site has no backend, so the visitor sends the message from their own email.
 * Computers get Gmail in a new tab of the same browser, because mailto: opens whatever
 * mail program the system has set. Phones keep mailto:, which opens their mail app.
 */
export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const validateOne = (field, value) =>
    setErrors((current) => ({ ...current, [field.name]: field.validate(value.trim()) }));

  const onSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, value.trim()]),
    );
    const nextErrors = Object.fromEntries(FIELDS.map((f) => [f.name, f.validate(values[f.name])]));
    setErrors(nextErrors);

    const firstInvalid = FIELDS.find((field) => nextErrors[field.name]);
    if (firstInvalid) {
      form.elements[firstInvalid.name].focus();
      return;
    }

    const links = mailLinks(values);
    const onPhone = window.matchMedia("(pointer: coarse)").matches;
    if (onPhone) window.location.href = links.app;
    else window.open(links.gmail, "_blank", "noopener");
    setSent({ ...links, onPhone });
  };

  return (
    <form className="contact-form card" data-reveal noValidate onSubmit={onSubmit}>
      {FIELDS.map((field) => {
        const { name, label, multiline, type = "text", autoComplete } = field;
        const Control = multiline ? "textarea" : "input";
        const id = `contact-${name}`;
        return (
          <div className="form-field" key={name}>
            <label htmlFor={id}>{label}</label>
            <Control
              id={id}
              name={name}
              autoComplete={autoComplete}
              {...(multiline ? { rows: 4 } : { type })}
              required
              aria-invalid={Boolean(errors[name])}
              aria-describedby={`${id}-error`}
              onBlur={(event) => event.target.value && validateOne(field, event.target.value)}
            />
            <p className="form-error" id={`${id}-error`}>
              {errors[name]}
            </p>
          </div>
        );
      })}
      <button type="submit" className="btn btn-dark ripple form-submit" data-sent={Boolean(sent)}>
        Send message <FaPaperPlane className="form-plane" aria-hidden="true" />
      </button>
      <p className="form-status" role="status">
        {sent && (
          <>
            {sent.onPhone ? "Your email app should open" : "Gmail should open in a new tab"} with your message
            ready. Press Send there to finish. Not opening?{" "}
            {sent.onPhone ? (
              <ExternalLink href={sent.gmail}>Use Gmail</ExternalLink>
            ) : (
              <a href={sent.app}>Use your email app</a>
            )}
            .
          </>
        )}
      </p>
    </form>
  );
}
