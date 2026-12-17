"use client";

import { useEffect, useState } from "react";

const EVENT = "voita:toast";
export const toast = (message: string) =>
  window.dispatchEvent(new CustomEvent(EVENT, { detail: message }));

export default function Toaster() {
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      setOpen(true);
      clearTimeout(timer);
      timer = setTimeout(() => setOpen(false), 2600);
    };
    window.addEventListener(EVENT, show);
    return () => {
      window.removeEventListener(EVENT, show);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      className={`pointer-events-none fixed bottom-7 left-1/2 z-[90] w-max max-w-[88vw] -translate-x-1/2 rounded-full bg-navy-700 px-5 py-[11px] text-center text-[13.5px] font-semibold text-paper transition-all duration-200 ${open ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"}`}
    >
      {message}
    </div>
  );
}
