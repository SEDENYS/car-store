"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";

export function HeaderWrapper() {
  const pathname = usePathname();
  const isAuth = pathname === "/login" || pathname === "/signup";
  const isHeroPage = pathname === "/desktop-1" || pathname === "/desktop-3";
  if (isAuth || isHeroPage) return null;
  return <Header />;
}
