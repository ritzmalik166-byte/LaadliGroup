"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Dropdown from "@/components/Dropdown";
import { icon } from "@/lib/site";
import { projects } from "@/lib/projects";

type Lead = { name: string; phone: string; email: string; project: string; date: string; consent: boolean };
type Errors = Partial<Record<"name" | "phone" | "email" | "date" | "consent", boolean>>;

const projectNames = projects.map((p) => p.name);
const empty: Lead = { name: "", phone: "", email: "", project: projectNames[0], date: "", consent: true };

// Front-end only for now: connect this to your CRM or API endpoint.
async function submitLead(lead: Lead): Promise<void> {
  void lead;
}

const validate = (l: Lead): Errors => ({
  name: !l.name.trim(),
  phone: !/^[0-9+\s-]{10,16}$/.test(l.phone.trim()),
  email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email.trim()),
  date: !l.date,
  consent: !l.consent,
});

export default function VisitForm({ project }: { project?: string }) {
  const [lead, setLead] = useState<Lead>(project ? { ...empty, project } : empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [dates, setDates] = useState<string[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  // Next 14 days, built in the browser so they match the visitor's calendar.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const now = new Date();
    setDates(Array.from({ length: 14 }, (_, i) => fmt.format(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i + 1))));
  }, []);

  const set = <K extends keyof Lead>(key: K, value: Lead[K]) => {
    const next = { ...lead, [key]: value };
    setLead(next);
    // Clear an error as soon as the field becomes valid.
    if (key in errors && errors[key as keyof Errors]) setErrors({ ...errors, [key]: validate(next)[key as keyof Errors] });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("");
    const found = validate(lead);
    setErrors(found);
    const firstBad = (["name", "phone", "email", "date", "consent"] as const).find((k) => found[k]);
    if (firstBad) {
      const target = firstBad === "date"
        ? formRef.current?.querySelector<HTMLElement>("[data-field='date'] .dropdown__btn")
        : formRef.current?.querySelector<HTMLElement>(`[name='${firstBad}']`);
      target?.focus();
      return;
    }
    await submitLead(lead);
    setStatus(`Thank you, ${lead.name.trim().split(" ")[0]}. Our team will call you to confirm your visit.`);
    setLead(project ? { ...empty, project } : empty);
  };

  const field = (key: keyof Errors) => `field${errors[key] ? " is-invalid" : ""}`;

  return (
    <form className="form" id="visitForm" ref={formRef} noValidate onSubmit={onSubmit} data-reveal>
      <div className="form__head">
        <h3>Schedule a private visit</h3>
        <p>Share a few details and we will call you back.</p>
      </div>

      <label className={field("name")}>
        <span className="field__label">FULL NAME</span>
        <input type="text" name="name" placeholder="Enter your name" autoComplete="name" value={lead.name} onChange={(e) => set("name", e.target.value)} />
        <span className="field__error">Please enter your name.</span>
      </label>
      <label className={field("phone")}>
        <span className="field__label">PHONE NUMBER</span>
        <input type="tel" name="phone" placeholder="+91" autoComplete="tel" inputMode="tel" value={lead.phone} onChange={(e) => set("phone", e.target.value)} />
        <span className="field__error">Please enter a valid phone number.</span>
      </label>
      <label className={field("email")}>
        <span className="field__label">EMAIL ADDRESS</span>
        <input type="email" name="email" placeholder="you@example.com" autoComplete="email" value={lead.email} onChange={(e) => set("email", e.target.value)} />
        <span className="field__error">Please enter a valid email address.</span>
      </label>

      <div className="field">
        <span className="field__label" id="projectLabel">PREFERRED PROJECT</span>
        <Dropdown labelId="projectLabel" name="project" options={projectNames} value={lead.project} onChange={(v) => set("project", v)} />
      </div>

      <div className={field("date")} data-field="date">
        <span className="field__label" id="dateLabel">PREFERRED VISIT DATE</span>
        <Dropdown labelId="dateLabel" name="date" options={dates} value={lead.date} placeholder="Select a date" onChange={(v) => set("date", v)} />
        <span className="field__error">Please choose a date.</span>
      </div>

      <label className={`consent${errors.consent ? " is-invalid" : ""}`}>
        <input type="checkbox" name="consent" checked={lead.consent} onChange={(e) => set("consent", e.target.checked)} />
        <span className="consent__box"><img src={icon("check-white")} width={14} height={14} alt="" /></span>
        <span className="consent__text">I agree to be contacted by Laadli Group about its projects by call, SMS, WhatsApp or email.</span>
      </label>

      <button className="btn btn--submit" type="submit">Schedule my visit <img src={icon("arrow-submit")} width={20} height={20} alt="" /></button>
      <p className={`form__status${status ? " is-shown" : ""}`} role="status" aria-live="polite">{status}</p>
    </form>
  );
}
