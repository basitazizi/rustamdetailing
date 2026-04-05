"use client";

import { FormEvent, useState } from "react";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4">
        <input className="field" name="name" placeholder="Full name" required />
        <input
          className="field"
          name="phone"
          placeholder="Phone number"
          inputMode="tel"
          required
        />
        <input
          className="field"
          name="location"
          placeholder="Service address or area"
          required
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <input className="field" type="date" name="date" required />
          <input className="field" type="time" name="time" required />
        </div>
      </div>

      <button type="submit" className="primary-button w-full">
        Confirm Booking
      </button>

      <p
        className={`rounded-2xl border px-4 py-3 text-sm transition ${
          submitted
            ? "border-sky-400/40 bg-sky-400/10 text-white"
            : "border-white/[0.08] bg-white/[0.02] text-white/52"
        }`}
      >
        {submitted
          ? "Booking submission coming soon"
          : "Choose a date and time to preview the booking flow."}
      </p>
    </form>
  );
}
