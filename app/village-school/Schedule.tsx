// 마을학교 세 교실이 같이 쓰는 일정 틀(2026-12-24).
// - Glance: 쪽 맨 위 한눈 요약(대상·기간·횟수) — 그 쪽에 이미 있는 값만 받는다.
// - DayAccordion: 날짜(회차 묶음)마다 접고 펼치는 일정표. <details> 라 스크립트 없이 동작한다.
import Icon, { type IconName } from "../components/Icon";

export type Tone = "lime" | "sea" | "teal";

const TONE: Record<Tone, { ring: string; badge: string; theme: string; time: string; line: string; soft: string; icon: string; label: string }> = {
  lime: { ring: "ring-lime-100", badge: "bg-lime-600", theme: "text-lime-800", time: "text-lime-700", line: "border-lime-200", soft: "border-lime-100", icon: "text-lime-600", label: "text-lime-700" },
  sea: { ring: "ring-sea-100", badge: "bg-sea-600", theme: "text-sea-800", time: "text-sea-600", line: "border-sea-100", soft: "border-sea-100", icon: "text-sea-500", label: "text-sea-600" },
  teal: { ring: "ring-teal-100", badge: "bg-teal-600", theme: "text-teal-800", time: "text-teal-700", line: "border-teal-200", soft: "border-teal-100", icon: "text-teal-600", label: "text-teal-700" },
};

export type GlanceItem = { icon: IconName; k: string; v: string };

/** 한눈 요약 — 대상·기간·횟수 세 칸. */
export function Glance({ items, tone, title }: { items: GlanceItem[]; tone: Tone; title?: string }) {
  const t = TONE[tone];
  return (
    <div className={`rounded-2xl bg-white p-4 ring-1 ${t.ring}`}>
      {title && <p className={`mb-3 font-bold ${t.theme}`}>{title}</p>}
      <dl className="grid gap-3 sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.k} className="flex items-start gap-3">
            <Icon name={it.icon} className={`mt-0.5 h-5 w-5 ${t.icon}`} />
            <div>
              <dt className={`text-sm font-semibold ${t.label}`}>{it.k}</dt>
              <dd className="font-semibold leading-snug text-sea-900">{it.v}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** 며칠·활동 몇 개 — 일정표에 있는 것을 센 값. */
export function countLabel(days: { sessions: unknown[] }[]) {
  const n = days.reduce((a, d) => a + d.sessions.length, 0);
  return `${days.length}일 · 활동 ${n}개`;
}

export type ScheduleSession = {
  key: string;
  time?: string;
  title: string;
  desc?: string;
  place?: string;
  optional?: boolean;
};
export type ScheduleDay = { label: string; theme: string; summary?: string; sessions: ScheduleSession[] };

export function DayAccordion({ days, tone }: { days: ScheduleDay[]; tone: Tone }) {
  const t = TONE[tone];
  return (
    <div className="mt-6">
      <p className="text-sm text-sea-700">날짜를 누르면 그날 일정이 펼쳐집니다.</p>
      <div className="mt-3 space-y-3">
        {days.map((day) => (
          <details key={day.label} className={`group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ${t.ring}`}>
            <summary className="flex min-h-tap cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className={`rounded-full ${t.badge} px-3 py-1 text-sm font-bold text-white`}>{day.label}</span>
                  <span className="text-sm font-medium text-sea-700">활동 {day.sessions.length}개</span>
                </span>
                <span className={`mt-2 block text-lg font-bold leading-snug ${t.theme}`}>{day.theme}</span>
                {day.summary && <span className="mt-1 block text-sm leading-relaxed text-sea-700">{day.summary}</span>}
              </span>
              <Icon name="chevronDown" className={`h-6 w-6 transition-transform group-open:rotate-180 ${t.icon}`} />
            </summary>
            <ul className={`space-y-4 border-t ${t.soft} px-5 py-5`}>
              {day.sessions.map((s) => (
                <li key={s.key} className={`grid gap-1 border-l-2 ${t.line} pl-4 sm:grid-cols-[4.5rem_1fr] sm:gap-4`}>
                  {s.time !== undefined && <span className={`text-sm font-semibold ${t.time}`}>{s.time}</span>}
                  <div className={s.time === undefined ? "sm:col-span-2" : undefined}>
                    <p className="font-semibold text-sea-900">
                      {s.title}
                      {s.optional && (
                        <span className="ml-2 rounded bg-earth-100 px-1.5 py-0.5 text-sm font-normal text-earth-700">선택</span>
                      )}
                    </p>
                    {s.desc && <p className="mt-0.5 text-sm leading-relaxed text-sea-700">{s.desc}</p>}
                    {s.place && (
                      <p className="mt-0.5 text-sm text-sea-600">
                        <Icon name="pin" className="mr-1 h-3.5 w-3.5 align-[-2px]" label="장소" />
                        {s.place}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}

/** 요약에 올린 칸을 뺀 나머지 안내(장소·정원·준비물·참가비 …). */
export function FactGrid({ facts, tone }: { facts: { k: string; v: string }[]; tone: Tone }) {
  const t = TONE[tone];
  const bg = tone === "lime" ? "bg-lime-100" : tone === "teal" ? "bg-teal-100" : "bg-sea-100";
  return (
    <dl className={`grid gap-px overflow-hidden rounded-2xl ${bg} ring-1 ${t.ring} sm:grid-cols-2`}>
      {facts.map((f) => (
        <div key={f.k} className="bg-white px-5 py-4">
          <dt className={`text-sm font-semibold ${t.label}`}>{f.k}</dt>
          <dd className="mt-1 font-medium text-sea-900">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}
