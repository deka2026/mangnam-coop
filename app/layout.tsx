import type { Metadata } from "next";
import Link from "next/link";
import Sidebar from "./components/Sidebar";
import Icon from "./components/Icon";
import "./globals.css";

// 공개 주소 — sakyowon.co.kr 아래 /mangnam-coop (next.config.js 의 basePath 와 같아야 한다)
const SITE_URL = "https://sakyowon.co.kr/mangnam-coop";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  // 쪽마다 제 주소를 canonical 로(상대 "./" 는 그 쪽 경로 기준으로 풀린다)
  alternates: { canonical: "./" },
  title: "망남마을협동조합",
  description:
    "마을식당·편의점, 별달물멍잠자리, 망남마을학교, 플로깅·별달물멍 — 망남마을협동조합의 지속가능한 마을경제.",
  openGraph: {
    title: "망남마을협동조합",
    description:
      "마을식당·편의점, 별달물멍잠자리, 망남마을학교, 플로깅·별달물멍 — 지속가능한 마을경제.",
    type: "website",
    locale: "ko_KR",
    url: "./",
    siteName: "망남마을협동조합",
    images: [{ url: `${SITE_URL}/img/mangnam-port-aerial-01.jpg`, alt: "하늘에서 본 망남 포구와 마을" }],
  },
};

// 구조화 데이터 — 이 사이트에 이미 공개된 값만 적는다(전화·대표자·계좌는 정해지면 추가).
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "망남마을협동조합",
  url: `${SITE_URL}/`,
  description: "완도 망남생활권 주민이 함께 소유하고 함께 나누는 마을 자립 조직.",
  image: `${SITE_URL}/img/mangnam-port-aerial-01.jpg`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "KR",
    addressRegion: "전남광주통합특별시",
    addressLocality: "완도군 완도읍",
    streetAddress: "망남리",
  },
};

const nav = [
  { href: "/business/village-store", label: "마을식당·편의점" },
  { href: "/business/stay", label: "별달물멍잠자리" },
  { href: "/village-school", label: "망남마을학교" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        {/* 2026-12-24: tailwind.config.ts 가 선언한 Pretendard 를 실제로 부른다(망남 활력 사이트와 같은 방식) */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {/* 12-21 공용 스크롤 효과 — 수화가 끝난 뒤(load) 붙인다 */}
        <script dangerouslySetInnerHTML={{ __html: "addEventListener('load',function(){var f=document.createElement('script');f.src='https://sakyowon.co.kr/scroll-fx.js?v=20261221';document.body.appendChild(f)})" }} />
        <Sidebar />

        <div className="lg:ml-64">
          <main className="min-h-screen">{children}</main>

        <footer className="mt-20 border-t border-sea-100 bg-white">
          <div className="container-page py-10 grid gap-8 md:grid-cols-3 text-sm text-sea-700">
            <div>
              <div className="font-bold text-sea-900 mb-2">망남마을협동조합</div>
              <p>지속가능한 마을경제를 위한 주민 자립 조직.</p>
            </div>
            <div>
              <div className="font-semibold text-sea-800 mb-2">사업</div>
              <ul className="space-y-1">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="flex min-h-tap items-center hover:text-sea-900 lg:min-h-0">{n.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-semibold text-sea-800 mb-2">참여</div>
              <ul className="space-y-1">
                <li><Link href="/plogging" className="flex min-h-tap items-center hover:text-sea-900 lg:min-h-0">플로깅 신청</Link></li>
                <li><Link href="/mulmeong" className="flex min-h-tap items-center hover:text-sea-900 lg:min-h-0">별달물멍 스팟예약</Link></li>
                <li><Link href="/contact" className="flex min-h-tap items-center hover:text-sea-900 lg:min-h-0">문의·제휴</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-sea-100">
            <div className="container-page py-5 text-xs text-sea-600 flex flex-wrap justify-between gap-2">
              <span>
                © {new Date().getFullYear()} 망남마을협동조합
                <br />
                제작·운영 지원 :{" "}
                <a href="https://sakyowon.co.kr/" className="underline hover:text-sea-900">사회혁신교육원사회적협동조합</a>
                {" "}· 대전광역시 서구 관저중로80번길 8, 3층
                <br />
                사업자등록번호 397-82-00424 · 사업 : 교육, 컨설팅, IT
              </span>
              <span className="flex flex-wrap items-center gap-3">
                <a href="https://sakyowon.co.kr/" className="inline-flex min-h-tap items-center rounded-full border border-sea-200 px-3 py-0.5 hover:bg-sea-50 hover:text-sea-900 lg:min-h-0"><Icon name="home" className="mr-1.5 h-4 w-4" />사교원 관계 사이트</a>
                <span>지정기부금단체 등록 진행 중</span>
                {/* 2026-12-24: 관리자 문 둘(마을학교 신청 관리·조합 운영관리)을 작은 「운영자」 고리 하나로.
                    마을학교 신청 관리(/village-school/admin)는 운영관리 화면 안에서 들어간다. */}
                <Link href="/admin" rel="nofollow" className="inline-flex min-h-tap items-center px-1 text-sea-600 underline-offset-2 hover:text-sea-900 hover:underline lg:min-h-0">운영자</Link>
              </span>
            </div>
          </div>
        </footer>
        </div>
      </body>
    </html>
  );
}
