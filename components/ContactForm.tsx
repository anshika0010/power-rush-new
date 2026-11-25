"use client";

import { useId, useState, type FormEvent } from "react";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/powerrushofficial/" },
  { label: "Facebook", href: "https://www.facebook.com/powerrushofficials/" },
  { label: "YouTube", href: "https://www.youtube.com/@powerrushofficial" },
  { label: "Pinterest", href: "https://www.pinterest.com/powerrush_social/" },
];

const TOPICS = [
  "General question",
  "Flavours and ingredients",
  "Orders",
  "Stocking Power Rush",
  "Feedback",
];

const label = "block font-wide text-[11px] font-bold uppercase tracking-wide text-black";
const field =
  "mt-2 w-full rounded-lg border border-black/10 bg-[#f5f5fb] px-3 py-2.5 text-sm text-black outline-none transition-colors placeholder:text-black/40 focus:border-rush-blue focus:bg-white focus:ring-2 focus:ring-rush-blue/15";

/** Intro + social links on the left, form card on the right. */
export default function ContactForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    // TODO: send `data` to the contact inbox / API route before launch.
    void data;
    setStatus("sent");
    e.currentTarget.reset();
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
      {/* Left: intro + socials */}
      <div>
        <h2 className="font-wide text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold uppercase leading-tight text-black">
          Write to us
        </h2>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-black/75 sm:text-base">
          Use the form for questions about flavours, ingredients, orders, stores that want to
          stock Power Rush, or feedback on the drink. Please do not send medical details through
          the form. If you have a health question, speak to your doctor.
        </p>
        <p className="mt-4 text-sm text-black/75 sm:text-base">
          You can also find us on social media.
        </p>
        <ul className="mt-5 flex flex-wrap gap-3 lg:flex-col lg:items-start">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full border border-black/40 px-4 py-2 font-wide text-xs font-bold uppercase tracking-wide text-black transition-colors hover:border-rush-blue hover:bg-rush-blue hover:text-white"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: form card */}
      <form
        onSubmit={handleSubmit}
        aria-label="Contact form"
        className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-8"
      >
        <div>
          <label htmlFor={`${id}-first`} className={label}>First name</label>
          <input id={`${id}-first`} name="firstName" required autoComplete="given-name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-last`} className={label}>Last name</label>
          <input id={`${id}-last`} name="lastName" required autoComplete="family-name" className={field} />
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>Email</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-topic`} className={label}>Topic</label>
          <select id={`${id}-topic`} name="topic" defaultValue={TOPICS[0]} className={`${field} cursor-pointer`}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-message`} className={label}>Message</label>
          <textarea
            id={`${id}-message`}
            name="message"
            required
            rows={5}
            placeholder="Type your message here"
            className={`${field} resize-y`}
          />
        </div>

        <label
          htmlFor={`${id}-consent`}
          className="flex cursor-pointer items-start gap-3 text-xs leading-snug text-black/80"
        >
          <input
            id={`${id}-consent`}
            name="consent"
            type="checkbox"
            required
            className="mt-0.5 size-3.5 shrink-0 cursor-pointer accent-rush-blue"
          />
          <span>I give permission to contact me at this email address.</span>
        </label>

        <button
          type="submit"
          className="w-full rounded-full bg-rush-blue py-3 font-wide text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-rush-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rush-blue"
        >
          Send
        </button>

        <p role="status" className="text-center text-sm text-rush-blue empty:hidden">
          {status === "sent" ? "Thanks! We'll get back to you soon." : ""}
        </p>
      </form>
    </div>
  );
}
