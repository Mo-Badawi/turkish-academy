"use client";
/** Tiny hash router so the whole app runs from a single HTML file (file:// friendly). */
import { createContext, useContext, useSyncExternalStore } from "react";

function current() {
  const h = window.location.hash.replace(/^#/, "") || "/";
  const [path, query = ""] = h.split("?");
  return { path: path || "/", query };
}
let snap = typeof window !== "undefined" ? current() : { path: "/", query: "" };
let key = typeof window !== "undefined" ? window.location.hash : "";
function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
}
function getSnap() {
  if (window.location.hash !== key) {
    key = window.location.hash;
    snap = current();
  }
  return snap;
}
export function useLocation() {
  return useSyncExternalStore(subscribe, getSnap, getSnap);
}

export function navigate(to: string, replace = false) {
  const target = "#" + (to.startsWith("/") ? to : "/" + to);
  if (replace) window.location.replace(target);
  else window.location.hash = target.slice(1);
  window.scrollTo(0, 0);
}

export const ParamsContext = createContext<Record<string, string>>({});
export const useRouteParams = () => useContext(ParamsContext);

export function match(pattern: string, path: string): Record<string, string> | null {
  const a = pattern.split("/").filter(Boolean);
  const b = path.split("/").filter(Boolean);
  if (a.length !== b.length) return null;
  const out: Record<string, string> = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith(":")) out[a[i].slice(1)] = decodeURIComponent(b[i]);
    else if (a[i] !== b[i]) return null;
  }
  return out;
}
