"use client";
import { useState, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, MotionConfig } from "motion/react";
import {
  Menu,
  Moon,
  Sun,
  X,
  Coffee,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import dynamic from "next/dynamic";
import { person, payment } from "./data";
const QR = dynamic(() => import("react-qr-code"), { ssr: false });
const subscribe = () => () => {};
export function Header({ journal }: { journal: boolean }) {
  const path = usePathname(),
    { resolvedTheme, setTheme } = useTheme();
  // The server cannot read the visitor's saved preference.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [open, toggle] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          trigger.current?.focus();
        }
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link className="logo" href="/" onClick={() => toggle(false)}>
          Faisal<span>.</span>
        </Link>
        <button
          className="mobile"
          aria-label="Toggle navigation"
          aria-expanded={open}
          ref={trigger}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          {[
            "Home",
            "Work",
            "About",
            ...(journal ? ["Journal"] : []),
            "Contact",
            "Résumé",
          ].map((name) => {
            const href =
              name === "Home"
                ? "/"
                : name === "Résumé"
                  ? "/resume"
                  : "/" + name.toLowerCase();
            return (
              <Link
                key={href}
                href={href}
                aria-current={
                  path === href || path.startsWith(href + "/")
                    ? "page"
                    : undefined
                }
                onClick={() => toggle(false)}
              >
                {name}
                {name === "Résumé" && <ArrowUpRight size={15} />}
              </Link>
            );
          })}
        </nav>
        <div className="theme" role="group" aria-label="Appearance">
          {(["light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-label={mode === "light" ? "Light mode" : "Dark mode"}
              title={mode === "light" ? "Light mode" : "Dark mode"}
              aria-pressed={mounted ? resolvedTheme === mode : undefined}
              onClick={() => setTheme(mode)}
            >
              {mode === "light" ? <Sun /> : <Moon />}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
export function CopyValue({ value, label }: { value: string; label: string }) {
  const [status, set] = useState("");
  return (
    <button
      aria-label={"Copy " + label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied");
        } catch {
          set("Select and copy manually");
        }
        setTimeout(() => set(""), 2200);
      }}
    >
      {status === "Copied" ? <Check /> : <Copy />}
      <span role="status">{status}</span>
    </button>
  );
}
export function Support() {
  const modal = useRef<HTMLDialogElement>(null);
  const [amount, set] = useState("100"),
    [custom, edit] = useState(false),
    [shown, show] = useState(false);
  const uri = payment(amount);
  return (
    <>
      <button
        className="btn coffee-button"
        aria-haspopup="dialog"
        onClick={() => {
          show(true);
          modal.current?.showModal();
        }}
      >
        <Coffee /> Buy me a coffee
      </button>
      <dialog
        className="coffee-dialog"
        aria-labelledby="support"
        ref={modal}
        onClose={() => show(false)}
      >
        <button
          className="absolute right-3 top-3"
          aria-label="Close"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <h2 id="support">How awake should I be?</h2>
        <p aria-live="polite">
          {custom
            ? "You’re the barista now."
            : amount === "100"
              ? "One coffee. I can see the bug."
              : amount === "200"
                ? "Two coffees. I can fix the bug."
                : "Three coffees. I am the bug."}
        </p>
        <div className="flex flex-wrap gap-2 justify-center">
          {["100", "200", "300", "Custom"].map((a) => (
            <button
              key={a}
              aria-pressed={a === "Custom" ? custom : !custom && a === amount}
              onClick={() => {
                edit(a === "Custom");
                set(a === "Custom" ? "" : a);
              }}
            >
              {a === "Custom" ? a : "₹" + a}
            </button>
          ))}
        </div>
        {custom && (
          <input
            aria-label="Custom amount in rupees"
            inputMode="decimal"
            placeholder="Amount in INR"
            value={amount}
            onChange={(e) => set(e.target.value)}
          />
        )}
        {uri ? (
          <>
            <div className="qr">{shown && <QR size={170} value={uri} />}</div>
            <p>
              Scan in a UPI app and verify ₹{amount} for {person.name} before
              paying.
            </p>
            <a className="btn primary" href={uri}>
              Pay using UPI
            </a>
          </>
        ) : (
          <p role="alert">
            Enter ₹0.01 to ₹999999999.99 with up to two decimal places.
          </p>
        )}
        <div className="flex items-center justify-center flex-wrap">
          {person.upi}
          <CopyValue value={person.upi} label="UPI ID" />
        </div>
      </dialog>
    </>
  );
}
export function Gallery({
  children,
  categories,
}: {
  children: React.ReactNode[];
  categories: string[];
}) {
  const [filter, set] = useState("All");
  return (
    <MotionConfig reducedMotion="user">
      <div className="filters">
        {["All", "Backend", "Full Stack", "Frontend", "Open Source"].map(
          (f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
              {f}
            </button>
          ),
        )}
      </div>
      <div className="pair">
        {children.map((item, i) =>
          filter === "All" || filter === categories[i] ? (
            <motion.div
              key={i}
              initial={{ y: 6 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {item}
            </motion.div>
          ) : null,
        )}
      </div>
      {filter === "Open Source" && (
        <p role="status">
          None of these projects has a verified open-source license.{" "}
          <a href={person.github}>Browse public repositories ↗</a>
        </p>
      )}
    </MotionConfig>
  );
}
