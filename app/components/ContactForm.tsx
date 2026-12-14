"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

const contactEmail = "chijiokeheavens@gmail.com";

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          company: formData.get("company"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "We couldn't send your message. Please try again.");
      form.reset();
      setStatus({ type: "success", text: "Thanks! Your message has been sent. We’ll get back to you soon." });
    } catch (error) {
      setStatus({ type: "error", text: error instanceof Error ? error.message : "We couldn't send your message. Please email us directly." });
    } finally {
      setSending(false);
    }
  }

  return <form className="contact-form" onSubmit={sendMessage}>
    <label className="contact-honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off"/></label>
    <label>Your name<input name="name" autoComplete="name" required placeholder="Your name"/></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
    <label>What can we help with?<textarea name="message" rows={5} minLength={5} maxLength={5000} required placeholder="Write your message here..."/></label>
    <button className="primary-button" type="submit" disabled={sending}>{sending ? "Sending your message..." : <>Send message <ArrowRight size={16}/></>}</button>
    {status && <p className={`contact-form-note ${status.type}`} role={status.type === "error" ? "alert" : "status"}>{status.text}</p>}
    <small>Your message will be sent to {contactEmail}.</small>
  </form>;
}
