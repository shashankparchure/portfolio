"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus("The contact form is not configured. Please email me directly.");
      return;
    }

    setStatus("Sending your message…");
    const formData = new FormData(form);
    formData.append("access_key", accessKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setStatus("Your message could not be sent. Please email me directly.");
        return;
      }

      form.reset();
      setStatus("Message sent. Thank you for reaching out.");
    } catch {
      setStatus("Your message could not be sent. Please email me directly.");
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <div className="contact-form__field">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" autoComplete="name" required />
      </div>
      <div className="contact-form__field">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="contact-form__field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" rows="5" required />
      </div>
      <button className="contact-form__submit" type="submit" disabled={status.startsWith("Sending")}>
        Send a message <span aria-hidden="true">↗</span>
      </button>
      <p className="contact-form__status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
