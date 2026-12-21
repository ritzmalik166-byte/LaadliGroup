"use client";

import { useState, type FormEvent } from "react";
import { icon } from "@/lib/site";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  // Front-end only for now: connect this to your mailing list.
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("Please enter a valid email address.");
      return;
    }
    setStatus("Thank you. You are on the list.");
    setEmail("");
  };

  return (
    <form className="newsletter" noValidate onSubmit={onSubmit}>
      <p className="kicker">STAY IN THE LOOP</p>
      <p className="newsletter__copy">Launches, site updates and stories from Vrindavan, delivered occasionally.</p>
      <div className="newsletter__row">
        <input type="email" name="email" placeholder="Your email address" aria-label="Your email address" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" aria-label="Subscribe"><img src={icon("arrow-newsletter")} width={20} height={20} alt="" /></button>
      </div>
      <p className={`form__status form__status--dark${status ? " is-shown" : ""}`} role="status" aria-live="polite">{status}</p>
    </form>
  );
}
