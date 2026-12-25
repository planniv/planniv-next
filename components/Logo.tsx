import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Planniv Interior home" className={`block leading-none ${className}`}>
      <span className="block font-serif text-[1.7rem] font-semibold tracking-[0.32em]">PLANNIV</span>
      <span className="mt-1 block text-[0.55rem] tracking-[0.55em] text-gold">INTERIOR</span>
    </Link>
  );
}
