"use client";

import { useState, type FormEvent } from "react";

type FormState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const data: Record<string, FormDataEntryValue | boolean> = {
      ...Object.fromEntries(formData),
      consent: formData.get("consent") === "on",
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to send your message.");
      form.reset();
      setState("success");
      setMessage("Thank you. Your message has been sent.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your message.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <label>Full name<input name="name" autoComplete="name" required minLength={2} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label>Organization<input name="organization" autoComplete="organization" /></label>
      <label>Reason for reaching out
        <select name="inquiryType" required defaultValue="">
          <option value="" disabled>Select one</option>
          <option>Leadership opportunity</option>
          <option>Speaking invitation</option>
          <option>Guest teaching or mentoring</option>
          <option>Advisory conversation</option>
          <option>Other</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={7} required minLength={20} maxLength={3000} /></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent"><input name="consent" type="checkbox" required /> <span>I consent to my information being used to respond to this inquiry.</span></label>
      <button className="button" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
      {message && <p className={`form-status ${state}`} role="status">{message}</p>}
    </form>
  );
}
