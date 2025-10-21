import { useEffect } from "react";

export function useScrollLock(lock: boolean) {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (lock) {
      html.classList.add("overflow-hidden");
      body.classList.add("overflow-hidden");
    } else {
      html.classList.remove("overflow-hidden");
      body.classList.remove("overflow-hidden");
    }

    return () => {
      html.classList.remove("overflow-hidden");
      body.classList.remove("overflow-hidden");
    };
  }, [lock]);
}
