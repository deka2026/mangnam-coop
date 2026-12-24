import type { Metadata } from "next";
import Link from "next/link";
import Icon, { IconBadge, type IconName } from "../components/Icon";

export const metadata: Metadata = {
  title: "문의·제휴 | 망남마을협동조합",
  description: "망남마을협동조합 사업·제휴·후원 문의 안내.",
};

// 문의 전에 바로 할 수 있는 일 — 이 사이트에 이미 있는 신청 화면으로 가는 길만 모은다.
const SHORTCUTS: { href: string; icon: IconName; title: string; desc: string; cta: string }[] = [
  { href: "/business/village-store", icon: "utensils", title: "마을식당 예약", desc: "이름·연락처·메뉴를 남기면 마을로 바로 전달됩니다.", cta: "예약하러 가기" },
  { href: "/business/stay", icon: "night", title: "별달물멍잠자리 숙박", desc: "머물 기간을 고르고 숙박 신청을 남깁니다.", cta: "신청하러 가기" },
  { href: "/plogging", icon: "broom", title: "플로깅 참여", desc: "망남 해변을 걸으며 쓰레기를 줍는 활동에 신청합니다.", cta: "신청하러 가기" },
  { href: "/village-school", icon: "school", title: "망남마을학교", desc: "세 개의 교실 안내와 다음 기수 소식을 봅니다.", cta: "교실 보러 가기" },
];

export default function Page() {
  return (
    <>
      <section className="bg-sea-50 border-b border-sea-100">
        <div className="container-page py-16">
          <p className="text-sea-600 font-semibold">문의</p>
          <h1 className="mt-2 section-title">문의 · 제휴</h1>
          <p className="section-sub">
            마을 사업 이용, 빈집·인력 제휴, 기부·펀딩, 취재 등 어떤 문의든 환영합니다.
          </p>
        </div>
      </section>

      <section className="container-page py-14 grid gap-6 sm:grid-cols-2">
        <div className="card">
          <h2 className="font-bold text-sea-800 text-lg">망남마을협동조합</h2>
          <p className="mt-2 text-sm text-sea-700">전남광주통합특별시 완도군 완도읍 망남리</p>
          <p className="mt-1 text-sm text-sea-700">완도 망남생활권 어촌신활력증진사업 마을 조직</p>
          {/* 2026-12-24 숨김: 이사장 결정 대기 — 조합 자체 연락처·이메일이 정해지면 여기에 적는다.
          <p className="mt-3 text-xs text-sea-600">※ 대표 연락처·이메일은 확정 후 안내 예정입니다.</p>
          */}
          <p className="mt-4 text-sm text-sea-700">
            전화 문의는 제작·운영을 돕는 사회혁신교육원 대표전화로 받습니다.
          </p>
          <p className="mt-1 text-lg font-bold text-sea-900">
            <Icon name="phone" className="mr-1.5 h-5 w-5 align-[-3px] text-sea-600" /><a href="tel:070-4196-4677" className="underline hover:text-sea-600">070-4196-4677</a>
          </p>
        </div>
        <div className="card">
          <h2 className="font-bold text-sea-800 text-lg">지금 문의하기</h2>
          <p className="mt-2 text-sm text-sea-700">
            글로 남기실 때는 앵커조직인 <strong>사회혁신교육원</strong> 홈페이지의
            문의 폼으로 연락 주시면 마을로 전달됩니다.
          </p>
          <a
            href="https://sakyowon.co.kr/#/ask"
            target="_blank"
            rel="noopener"
            className="btn-primary mt-4"
          >
            사교원 홈페이지에서 문의 →
          </a>
        </div>
      </section>

      <section className="container-page pb-16">
        <h2 className="section-title text-2xl sm:text-3xl">이런 일은 여기서 바로 하실 수 있습니다</h2>
        <p className="section-sub">예약·신청은 문의를 거치지 않고 각 화면에서 바로 남기실 수 있습니다.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SHORTCUTS.map((s) => (
            <Link key={s.href} href={s.href} className="card group flex items-start gap-4 transition hover:ring-sea-300">
              <IconBadge name={s.icon} />
              <span className="min-w-0">
                <span className="block text-lg font-bold text-sea-800 group-hover:text-sea-600">{s.title}</span>
                <span className="mt-1 block leading-relaxed text-sea-700">{s.desc}</span>
                <span className="mt-2 block font-semibold text-sea-600">{s.cta} →</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
