import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};

export function useScreenBreakpoint(breakpoint: number) {
  return useSyncExternalStore(
    subscribe,
    () => window.innerWidth < breakpoint,
    () => true,
  );
}
