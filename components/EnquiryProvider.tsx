"use client";

import { X } from "lucide-react";
import { createContext, useCallback, useContext, useRef, useState, type FormEvent, type ReactNode } from "react";

type Ctx = { open: () => void };
const EnquiryContext = createContext<Ctx>({ open: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

type Status = "idle" | "sending" | "sent" | "error";

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const open = useCallback(() => {
    setStatus("idle");
    setError("");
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

  const field = "mt-1.5 w-full border-0 border-b border-ink/30 bg-transparent py-3 text-base font-light text-ink outline-none focus:border-gold";
  const lab = "block text-[0.72rem] uppercase tracking-[0.2em] text-grey";

  return (
    <EnquiryContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialog}
        aria-label="Project enquiry"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92svh] w-[min(640px,94vw)] overflow-auto bg-ivory p-0 text-ink backdrop:bg-char/70"
      >
        <div className="relative p-6 sm:p-12">
          <button aria-label="Close" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 grid size-11 place-items-center">
            <X size={22} />
          </button>
          <span className="eyebrow">Start your project</span>
          <h2 className="text-[clamp(2rem,4vw,3rem)]">Tell us what you envision.</h2>

          {status === "sent" ? (
            <div role="status" className="mt-8">
              <h3 className="text-3xl">Thank you.</h3>
              <p className="mt-2 text-grey">We have received your enquiry and will be in touch shortly.</p>
              <button className="btn mt-6" onClick={() => dialog.current?.close()}>Close</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="mt-7 grid gap-5">
              <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={lab}>Name<input name="name" autoComplete="name" required className={field} /></label>
                <label className={lab}>Phone or email<input name="contact" autoComplete="email" required className={field} /></label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className={lab}>Space type
                  <select name="type" className={field}>
                    <option>Residential</option><option>Commercial</option><option>Kitchen</option><option>Furniture</option><option>Renovation</option>
                  </select>
                </label>
                <label className={lab}>Timeline
                  <select name="time" className={field}>
                    <option>Within 3 months</option><option>3–6 months</option><option>Just exploring</option>
                  </select>
                </label>
              </div>
              <label className={lab}>About your space<textarea name="message" rows={3} className={field} /></label>
              <p role="alert" className="min-h-5 text-sm text-red-800">{error}</p>
              <button type="submit" disabled={status === "sending"} className="btn btn-solid justify-self-start disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send Enquiry"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </EnquiryContext.Provider>
  );
}

export function EnquiryButton({ children, className = "btn btn-solid" }: { children: ReactNode; className?: string }) {
  const { open } = useEnquiry();
  return <button type="button" onClick={open} className={className}>{children}</button>;
}
