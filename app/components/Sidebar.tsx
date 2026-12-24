"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon, { type IconName } from "./Icon";

type NavLink = { href: string; label: string; icon?: IconName };

const sections: { title: string; links: NavLink[] }[] = [
  {
    title: "사업",
    links: [
      { href: "/business/village-store", label: "마을식당·편의점", icon: "utensils" },
      { href: "/business/stay", label: "별달물멍잠자리", icon: "night" },
    ],
  },
  {
    title: "마을학교",
    links: [
      { href: "/village-school", label: "세 개의 교실", icon: "school" },
    ],
  },
  {
    title: "참여",
    links: [
      { href: "/plogging", label: "플로깅 신청", icon: "broom" },
    ],
  },
  {
    title: "조합 운영",
    links: [
      { href: "/disclosure", label: "경영공시", icon: "clipboard" },
      { href: "/performance", label: "사업 실적", icon: "chart" },
    ],
  },
  {
    title: "안내",
    links: [{ href: "/contact", label: "문의·제휴", icon: "message" }],
  },
  // 2026-11-27 사이드바 16→10줄: 교실 셋은 「세 개의 교실」 화면 안 카드로, 스팟예약은 잠자리 화면 안 단추로
];

const related = [
  { href: "https://sakyowon.co.kr/", label: "사교원 통합사이트 ↗", bold: true },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    // 마을학교는 교실 세 화면에서도 켜진다(사이드바에 교실 줄이 따로 없음)
    if (href === "/business/stay") return pathname.startsWith(href) || pathname.startsWith("/mulmeong");
    return pathname.startsWith(href);
  };

  const linkClass = (href: string) =>
    `flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm transition-colors lg:min-h-0 ${
      isActive(href)
        ? "bg-sea-600 text-white font-semibold"
        : "text-sea-700 hover:bg-sea-50 hover:text-sea-900"
    }`;

  return (
    <>
      {/* 모바일 상단바 */}
      <div className="lg:hidden sticky top-0 z-40 flex h-14 items-center justify-between border-b border-sea-100 bg-white/90 px-4 backdrop-blur">
        <Link href="/" className="flex min-h-tap items-center gap-2 font-bold text-sea-800">
          <Icon name="wave" className="h-6 w-6 text-sea-600" />
          <span>망남마을협동조합</span>
        </Link>
        <button
          aria-label="메뉴 열기"
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 items-center justify-center rounded-md text-sea-700 hover:bg-sea-50"
        >
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </div>

      {/* 모바일 오버레이 */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* 좌측 사이드바 */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r border-sea-100 bg-white px-4 py-5 transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex min-h-tap items-center gap-2 font-bold text-sea-900"
          >
            <Icon name="wave" className="h-7 w-7 text-sea-600" />
            <span className="leading-tight">망남마을<br />협동조합</span>
          </Link>
          <button
            aria-label="메뉴 닫기"
            onClick={() => setOpen(false)}
            className="flex h-11 w-11 items-center justify-center rounded-md text-sea-600 hover:bg-sea-50 lg:hidden"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-4">
          <Link href="/" onClick={() => setOpen(false)} className={linkClass("/")}>
            <Icon name="home" className="mr-2 h-[18px] w-[18px]" />
            홈
          </Link>
          {sections.map((sec) => (
            <div key={sec.title}>
              <div className="px-3 pb-1 text-xs font-bold uppercase tracking-wide text-sea-400">
                {sec.title}
              </div>
              {sec.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={linkClass(l.href)}
                >
                  {l.icon && <Icon name={l.icon} className="mr-2 h-[18px] w-[18px]" />}
                  {l.label}
                </Link>
              ))}
            </div>
          ))}

          <div>
            <div className="px-3 pb-1 text-xs font-bold uppercase tracking-wide text-sea-400">
              관련 사이트
            </div>
            {related.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener"
                className={`flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm text-sea-600 hover:bg-sea-50 lg:min-h-0 ${
                  r.bold ? "font-bold" : ""
                }`}
              >
                {r.label}
              </a>
            ))}
          </div>
        </nav>

        {/* 2026-12-24 숨김: 이사장 결정 대기 — 기부 링크·계좌가 정해지기 전이라 「후원하기」 단추를 내린다.
            /donation 쪽은 그대로 있다. 되살릴 때 아래 주석을 풀면 된다.
        <Link
          href="/donation"
          onClick={() => setOpen(false)}
          className="btn-primary mt-6 w-full text-sm"
        >
          후원하기
        </Link>
        */}
      </aside>
    </>
  );
}
