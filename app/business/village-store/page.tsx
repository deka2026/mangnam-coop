import type { Metadata } from "next";
import { img } from "../../img";
import ReservationForm from "./ReservationForm";
import Icon, { IconBadge, IconLine, type IconName } from "../../components/Icon";

export const metadata: Metadata = {
  title: "마을식당·편의점 | 망남마을협동조합",
  description: "망남마을 주민·방문객·전복양식 노동자가 함께 이용하는 마을 공동 식당과 생활편의점.",
};

const STORE_CATEGORIES: { title: string; icon: IconName; items: string }[] = [
  {
    title: "식료품",
    icon: "bowl",
    items: "쌀·라면·통조림·조미료·계란 등 기본 식재료",
  },
  {
    title: "음료 · 간식",
    icon: "cup",
    items: "생수·음료·커피·과자·아이스크림",
  },
  {
    title: "생활용품",
    icon: "bottle",
    items: "세제·휴지·치약·비누 등 생활 위생용품",
  },
  {
    title: "어촌 작업용품",
    icon: "glove",
    items: "장갑·장화·우비 등 양식장·낚시 현장 소모품",
  },
];

/** 차례 번호 — 숫자 이모지 대신 동그라미 숫자 */
function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <span className="flex items-start gap-2">
      <span className="mt-[0.1em] inline-flex h-[1.4em] w-[1.4em] shrink-0 items-center justify-center rounded-full bg-sea-100 text-[0.85em] font-bold text-sea-700" aria-hidden>
        {n}
      </span>
      <span><span className="sr-only">{n}단계. </span>{children}</span>
    </span>
  );
}

export default function Page() {
  return (
    <>
      <section className="bg-sea-50 border-b border-sea-100">
        <div className="container-page py-16">
          <p className="text-sea-600 font-semibold">마을 사업</p>
          <h1 className="mt-2 section-title">마을식당 · 편의점</h1>
          <p className="section-sub">
            생활 인프라가 부족한 어촌 마을에, 주민과 방문객 그리고 전복 양식 현장의 외국인 근로자가
            함께 이용하는 마을 공동 식당과 생활편의점을 운영합니다.
          </p>
          <figure className="mt-6 m-0 max-w-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-fx="zoom" src={img("mangnam-abalone-hands-01.jpg")} alt="망남 앞바다 수산물 손질" className="w-full max-h-[340px] object-cover rounded-2xl ring-1 ring-sea-100" />
            <figcaption className="mt-2 text-xs text-sea-500">망남 앞바다 수산물 손질 (식당 사진은 개점 뒤 올립니다)</figcaption>
          </figure>
        </div>
      </section>

      {/* 마을식당 + 예약 */}
      <section className="container-page py-14">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold text-sea-800"><Icon name="utensils" className="h-7 w-7 text-sea-500" />마을식당</h2>
        <p className="mt-2 text-sm text-sea-700 max-w-2xl">
          전복 등 지역 수산물을 활용한 건강한 한 끼를 제공합니다. 마을 어르신 공동급식과
          방문객 대상 로컬 식사를 함께 운영해, 돌봄과 소득을 동시에 만듭니다.
        </p>
        <div className="mt-6">
          <ReservationForm />
        </div>
      </section>

      {/* 생활편의점 */}
      <section className="container-page pb-14">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold text-sea-800"><Icon name="store" className="h-7 w-7 text-sea-500" />생활편의점</h2>
        <p className="mt-2 text-sm text-sea-700 max-w-2xl">
          상점이 없는 생활권의 불편을 해소하는 기본 생필품 편의점입니다. 수익은
          협동조합을 통해 마을기금으로 적립됩니다.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STORE_CATEGORIES.map((c) => (
            <div key={c.title} className="card">
              <IconBadge name={c.icon} />
              <h3 className="mt-2 font-bold text-sea-800">{c.title}</h3>
              <p className="mt-1 text-sm text-sea-700">{c.items}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-sea-600">
          ※ 취급 품목은 개점 준비 중인 구성으로, 주민 수요를 반영해 계속 조정됩니다.
        </p>
      </section>

      {/* 이용안내 */}
      <section className="container-page pb-16">
        <h2 className="flex items-center gap-2.5 text-2xl font-bold text-sea-800"><Icon name="info" className="h-7 w-7 text-sea-500" />이용안내</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="card">
            <h3 className="font-bold text-sea-800">위치 · 운영시간</h3>
            <ul className="mt-3 space-y-2 text-sm text-sea-700">
              <li><IconLine name="pin">전남광주통합특별시 완도군 완도읍 망남리 (상세 위치는 개점 시 안내)</IconLine></li>
              <li><IconLine name="clock">운영시간·휴무일은 개점 준비가 마무리되는 대로 공지합니다.</IconLine></li>
            </ul>
          </div>
          <div className="card">
            <h3 className="font-bold text-sea-800">식당 이용 방법</h3>
            <ul className="mt-3 space-y-2 text-sm text-sea-700">
              <li><Step n={1}>위 예약 폼에 이름·연락처·메뉴·수량을 작성합니다.</Step></li>
              <li><Step n={2}>「예약 신청하기」를 누르면 마을로 바로 전달됩니다. 연결이 안 될 때만 내용을 복사해 문의 폼으로 보내 주세요.</Step></li>
              <li><Step n={3}>마을에서 확인 후 예약 확정 연락을 드립니다.</Step></li>
              <li><IconLine name="users">단체 식사·공동급식은 요청사항에 인원수를 적어 주세요.</IconLine></li>
            </ul>
          </div>
          <div className="card">
            <h3 className="font-bold text-sea-800">편의점 이용</h3>
            <ul className="mt-3 space-y-2 text-sm text-sea-700">
              <li><IconLine name="cart">예약 없이 운영시간 내 자유롭게 이용하실 수 있습니다.</IconLine></li>
              <li><IconLine name="card">결제 수단(카드·현금·계좌이체)은 개점 시 안내합니다.</IconLine></li>
              <li><IconLine name="box">필요한 품목이 있으면 문의 폼으로 알려 주세요. 입고에 반영합니다.</IconLine></li>
            </ul>
          </div>
          <div className="card bg-earth-50 ring-earth-200">
            <h3 className="font-bold text-sea-800">문의</h3>
            <p className="mt-3 text-sm text-sea-700">
              대표 전화·이메일은 확정되는 대로 이 페이지에 공지합니다. 그 전까지는
              사회혁신교육원 문의 폼을 통해 연락 주시면 마을로 전달됩니다.
            </p>
            <a
              href="https://sakyowon.co.kr/#/ask"
              target="_blank"
              rel="noopener"
              className="btn-outline mt-4"
            >
              문의하기 →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
