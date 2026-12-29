"use client";

import { X } from "lucide-react";
import { createContext, useCallback, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";

export type EnquiryPreset = {
  eyebrow?: string;
  heading?: string;
  type?: string;
  message?: string;
};

type Ctx = { open: (preset?: EnquiryPreset) => void };
const EnquiryContext = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

type Status = "idle" | "sending" | "sent" | "error";

const TYPES = ["Residential", "Commercial", "Kitchen", "Furniture", "Renovation"];

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [preset, setPreset] = useState<EnquiryPreset>({});

  const open = useCallback((next?: EnquiryPreset) => {
    setStatus("idle");
    setError("");
    setPreset(next ?? {});
    dialog.current?.showModal();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!data.name?.trim() || !data.contact?.trim()) {
      setError("Please add your name and a phone number or email so we can reply.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error ?? "Could not send your enquiry.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  // `text-base` (16px) prevents iOS Safari from auto-zooming on input focus.
  const field = "mt-1.5 w-full border-0 border-b border-ink/30 bg-transparent py-3 text-base font-light text-ink outline-none transition focus:border-gold";
  const lab = "block text-[0.72rem] uppercase tracking-[0.18em] text-grey";
  const formKey = `${preset.type ?? ""}-${preset.message ?? ""}-${status}`;

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Project enquiry"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92dvh] w-[min(640px,95vw)] overflow-y-auto overscroll-contain bg-ivory p-0 text-ink backdrop:bg-char/75"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-ivory/95 px-5 py-3.5 backdrop-blur sm:px-10">
          <span className="text-[0.68rem] uppercase tracking-[0.22em] text-gold">
            {preset.eyebrow ?? "Start your project"}
          </span>
          <button
            type="button"
            aria-label="Close enquiry form"
            onClick={() => dialog.current?.close()}
            className="grid size-10 cursor-pointer place-items-center rounded-full text-ink transition hover:bg-beige"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 sm:p-10">
          <h2 className="text-[clamp(1.85rem,4vw,2.85rem)] leading-tight">
            {preset.heading ?? "Tell us what you envision."}
          </h2>
          <p className="mt-2 text-sm text-grey">
            Share your room type, approximate timeline and requirements — we’ll get back to discuss next steps.
          </p>

          {status === "sent" ? (
            <div role="status" className="mt-8 border-t border-ink/10 pt-6">
              <h3 className="text-3xl">Thank you.</h3>
              <p className="mt-2 text-grey">We have received your enquiry and will be in touch shortly.</p>
              <button type="button" className="btn mt-6 w-full sm:w-auto" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </div>
          ) : (
            <form key={formKey} onSubmit={onSubmit} noValidate className="mt-6 grid gap-5">
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={lab}>
                  Name
                  <input name="name" autoComplete="name" placeholder="Your full name" required className={field} />
                </label>
                <label className={lab}>
                  Phone or email
                  <input name="contact" autoComplete="email" placeholder="How should we reach you?" required className={field} />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={lab}>
                  Space type
                  <select name="type" defaultValue={preset.type ?? "Residential"} className={field}>
                    {TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className={lab}>
                  Timeline
                  <select name="time" className={field}>
                    <option>Within 3 months</option>
                    <option>3–6 months</option>
                    <option>Just exploring</option>
                  </select>
                </label>
              </div>
              <label className={lab}>
                About your space
                <textarea
                  name="message"
                  rows={3}
                  defaultValue={preset.message ?? ""}
                  placeholder="Rooms, approximate size, style preference or questions..."
                  className={field}
                />
              </label>
              {error && <p role="alert" className="text-sm text-red-800">{error}</p>}
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-solid w-full justify-self-start disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" ? "Sending…" : "Send Enquiry"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </EnquiryContext.Provider>
  );
}

export function EnquiryButton({
  children,
  className = "btn btn-solid",
  preset,
}: {
  children: ReactNode;
  className?: string;
  preset?: EnquiryPreset;
}) {
  const { open } = useEnquiry();
  return (
    <button type="button" onClick={() => open(preset)} className={className}>
      {children}
    </button>
  );
}
