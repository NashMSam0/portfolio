"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, SquarePen, X } from "lucide-react";
import { useAdmin } from "@/lib/admin-auth";

/**
 * Discreet owner entry point, pinned to the bottom-right corner.
 * Visitors see a faint lock dot; clicking it asks for the owner password.
 * Once unlocked it becomes a shortcut to /admin.
 */
export default function CornerLogin() {
  const { unlocked, unlock } = useAdmin();
  const [open, setOpen] = useState(false);
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (unlock(pw)) {
      setOpen(false);
      setPw("");
      setError("");
    } else {
      setError("Wrong password. Try again.");
    }
  }

  return (
    <>
      {unlocked ? (
        <Link
          href="/admin"
          title="Manage projects (owner)"
          className="fixed bottom-4 right-4 z-50 grid size-10 place-items-center rounded-full border border-brand-cyan/50 bg-white/90 text-brand-blue shadow-lg shadow-brand-blue/15 backdrop-blur transition hover:bg-white hover:text-brand-purple"
        >
          <SquarePen size={16} />
        </Link>
      ) : (
        <button
          onClick={() => setOpen(true)}
          title="Owner login"
          aria-label="Owner login"
          className="fixed bottom-4 right-4 z-50 grid size-9 place-items-center rounded-full border border-brand-navy/10 bg-white/80 text-brand-navy/35 shadow-sm backdrop-blur transition hover:border-brand-cyan/50 hover:text-brand-blue"
        >
          <Lock size={14} />
        </button>
      )}

      {open && !unlocked && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-brand-navy/40 p-4 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div
            className="w-full max-w-xs rounded-2xl border border-brand-navy/10 bg-white p-5 shadow-2xl shadow-brand-navy/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-brand-navy">Owner login</h2>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="text-brand-navy/40 hover:text-brand-navy"
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={submit} className="mt-4 space-y-3">
              <input
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                placeholder="Password"
                autoFocus
                autoComplete="current-password"
                className="w-full rounded-xl border border-brand-navy/10 bg-brand-surface px-3 py-2.5 text-sm text-brand-navy outline-none placeholder:text-brand-navy/35 focus:border-brand-blue"
              />
              {error && <p className="text-xs text-red-500">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-blue/20 transition hover:brightness-110"
              >
                Unlock
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
