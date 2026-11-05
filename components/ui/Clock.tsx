"use client";

import { useEffect, useState } from "react";

/** Live WIB clock. Renders nothing on the server to avoid hydration drift. */
export function Clock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta",
        hour12: false,
      }).format(new Date());

    const tick = () => setTime(format());
    const warm = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, 20_000);
    return () => {
      window.clearTimeout(warm);
      window.clearInterval(id);
    };
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {time ? `${time} WIB` : "WIB"}
    </span>
  );
}
