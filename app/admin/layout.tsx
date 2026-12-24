import type { Metadata } from "next";

// 운영자 화면 — 검색에 잡히지 않게 한다(2026-12-24)
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
