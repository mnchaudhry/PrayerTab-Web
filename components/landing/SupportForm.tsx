"use client";

import type { FormEvent } from "react";

export function SupportForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <form className="grid gap-3" onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Your email address"
        className="w-full rounded-xl border-0 bg-(--color-surface-variant) px-4 py-3 text-(--color-on-surface) outline-none ring-1 ring-transparent transition focus-visible:ring-(--color-primary)"
      />
      <textarea
        rows={4}
        placeholder="How can we assist you?"
        className="w-full rounded-xl border-0 bg-(--color-surface-variant) px-4 py-3 text-(--color-on-surface) outline-none ring-1 ring-transparent transition focus-visible:ring-(--color-primary)"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-xl border-0 bg-white/10 px-4 py-3 font-semibold text-(--color-on-surface) transition hover:bg-white/20"
      >
        Send Message
      </button>
    </form>
  );
}
