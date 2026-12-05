"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        <span>Name</span>
        <input name="name" required maxLength={100} autoComplete="name" />
      </label>
      <label>
        <span>Your email</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" required rows={5} maxLength={4000} />
      </label>
      {/* honeypot: real people never see or fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message ↗"}
      </button>
      <p className="form-note" role="status" aria-live="polite">
        {status === "sent" && "Thanks, your message is in. I’ll reply soon."}
        {status === "error" && "Something went wrong. Please try again in a moment."}
      </p>
    </form>
  );
}
