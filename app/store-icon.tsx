import type { ReactNode } from "react";

type IconName = "grid" | "extension" | "book" | "support" | "search" | "user" | "login" | "left" | "right" | "shield" | "check" | "globe";
const paths: Record<IconName, ReactNode> = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  extension: <path d="M12 3h4v4a2.5 2.5 0 1 1 5 0v9h-5a2.5 2.5 0 1 1-5 0H3v-4h3a2.5 2.5 0 1 0 0-5H3V3h9z"/>,
  book: <><path d="M12 5v16M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z"/></>,
  support: <><path d="M3 14v-3a9 9 0 0 1 18 0v5a4 4 0 0 1-4 4h-3"/><rect x="3" y="11" width="4" height="6" rx="2"/><rect x="17" y="11" width="4" height="6" rx="2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></>,
  user: <><circle cx="12" cy="8" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
  login: <><path d="M10 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8M3 12h12m-5-5 5 5-5 5"/></>,
  left: <path d="M20 12H4m6-6-6 6 6 6"/>,
  right: <path d="M4 12h16m-6-6 6 6-6 6"/>,
  shield: <><path d="M12 3 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></>,
  check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z"/></>,
};
export function StoreIcon({ name }: { name: IconName }) {
  return <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
