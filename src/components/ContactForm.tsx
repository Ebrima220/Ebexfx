"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/content/site";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const level = String(data.get("level") || "");
    const format = String(data.get("format") || "");
    const message = String(data.get("message") || "");
    const body = [`Name: ${name}`, `Email: ${email}`, `Class: ${level}`, `Format: ${format}`, "", message].join("\n");
    const href = `mailto:${contact.email}?subject=${encodeURIComponent("Forex class with Ebexfx")}&body=${encodeURIComponent(body)}`;
    setOpened(true);
    window.location.href = href;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-2 text-sm">
        Name
        <input name="name" type="text" required autoComplete="name" />
      </label>
      <label className="grid gap-2 text-sm">
        Your email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="grid gap-2 text-sm">
        Beginner or advanced
        <select name="level" defaultValue="Beginner" required>
          <option>Beginner</option>
          <option>Advanced</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm">
        Online or in person
        <select name="format" defaultValue="Online" required>
          <option>Online</option>
          <option>In person</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm">
        Message
        <textarea name="message" required rows={5} className="resize-none" />
      </label>
      <button type="submit" className="w-full rounded-md bg-gold px-5 py-3 text-sm text-black">
        Send message
      </button>
      {opened ? (
        <p className="text-sm" role="status">
          If your email app did not open, use WhatsApp or copy {contact.email}.
        </p>
      ) : null}
    </form>
  );
}
