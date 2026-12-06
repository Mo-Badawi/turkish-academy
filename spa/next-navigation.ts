"use client";
import { useMemo } from "react";
import { navigate, useLocation, useRouteParams } from "./router";

export function useRouter() {
  return useMemo(() => ({ push: (h: string) => navigate(h), replace: (h: string) => navigate(h, true), back: () => history.back(), forward: () => history.forward(), refresh: () => undefined, prefetch: () => undefined }), []);
}
export const usePathname = () => useLocation().path;
export function useSearchParams() {
  const { query } = useLocation();
  return useMemo(() => new URLSearchParams(query), [query]);
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useParams = <T = any>() => useRouteParams() as T;
