// 선 아이콘 한 벌 — 이모지 대신 쓴다(2026-12-24).
// 24 격자, 선 굵기 1.75, 색은 글자색(currentColor)을 따른다. 그림 파일·바깥 자원 없음.
// 서버·클라이언트 컴포넌트 어디서나 쓸 수 있다(상태·훅 없음).
import type { ReactNode } from "react";

const PATHS = {
  wave: (
    <>
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  night: (
    <>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
      <path d="M19 2v4M21 4h-4" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
      <path d="M9 21v-7h6v7" />
    </>
  ),
  village: (
    <>
      <path d="M2 20v-8.5L7 7l5 4.500V20z" />
      <path d="M12 20h10v-7l-5-4-2.500 2" />
      <path d="M6 20v-4h2v4" />
    </>
  ),
  bed: (
    <>
      <path d="M2 5v15M22 20v-7a3 3 0 0 0-3-3H2" />
      <path d="M2 17h20M6 10V8" />
    </>
  ),
  check: <path d="M5 12.5 9.5 17 19 7.500" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.500 12.200 2.500 2.500 4.500-5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.600v.01" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  bell: (
    <>
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.300 21a1.940 1.940 0 0 0 3.400 0" />
    </>
  ),
  bowl: (
    <>
      <path d="M3 11h18a9 9 0 0 1-6 8.500V21H9v-1.500A9 9 0 0 1 3 11Z" />
      <path d="M9 3c0 1.500 1 1.500 1 3s-1 1.500-1 2M14 3c0 1.500 1 1.500 1 3s-1 1.500-1 2" />
    </>
  ),
  utensils: (
    <>
      <path d="M3 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V2M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2zm0 0v7" />
    </>
  ),
  cup: (
    <>
      <path d="M6 8h12l-1.500 13h-9z" />
      <path d="M5 8h14M12 8l1.500-6H17" />
    </>
  ),
  bottle: (
    <>
      <path d="M10 2h4M11 2v4h2V2" />
      <path d="M8 9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM8 13h8" />
    </>
  ),
  glove: (
    <>
      <path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V12M11 11V4.500a1.500 1.500 0 0 1 3 0V12M14 11.500V6.500a1.500 1.500 0 0 1 3 0V15a6 6 0 0 1-6 6h-.500a6 6 0 0 1-5-2.700l-2.200-3.700a1.500 1.500 0 0 1 2.500-1.600L8 15.500" />
    </>
  ),
  store: (
    <>
      <path d="m3 9 1.500-5h15L21 9" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M4.500 11.500V20h15v-8.500M9.500 20v-5h5v5" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.870M16 3.130a4 4 0 0 1 0 7.750" />
    </>
  ),
  cart: (
    <>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 2h2l2.700 12.400a2 2 0 0 0 2 1.600h9.700a2 2 0 0 0 2-1.600L22 7H5.100" />
    </>
  ),
  card: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </>
  ),
  box: (
    <>
      <path d="m21 8-9-5-9 5v8l9 5 9-5z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </>
  ),
  clip: (
    <path d="m21.440 11.050-9.190 9.190a6 6 0 0 1-8.490-8.490l8.570-8.570A4 4 0 1 1 18 8.840l-8.590 8.570a2 2 0 0 1-2.830-2.830l8.490-8.480" />
  ),
  school: (
    <>
      <path d="M22 10 12 5 2 10l10 5z" />
      <path d="M6 12v5c0 1.500 2.700 3 6 3s6-1.500 6-3v-5M22 10v6" />
    </>
  ),
  broom: (
    <>
      <path d="m20 4-7.500 7.500" />
      <path d="m10 9.500 4.500 4.500" />
      <path d="M10 9.500C6 10.500 4 14 3.500 20.500c6.500-.5 10-2.500 11-6.500" />
      <path d="m7 14.500 2.500 2.500" />
    </>
  ),
  clipboard: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 6-7M16 7h4v4" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  phone: (
    <path d="M22 16.920v3a2 2 0 0 1-2.180 2 19.790 19.790 0 0 1-8.630-3.070 19.500 19.500 0 0 1-6-6 19.790 19.790 0 0 1-3.070-8.670A2 2 0 0 1 4.110 2h3a2 2 0 0 1 2 1.720c.127.960.361 1.903.700 2.810a2 2 0 0 1-.450 2.110L8.090 9.910a16 16 0 0 0 6 6l1.270-1.270a2 2 0 0 1 2.110-.450c.907.339 1.850.573 2.810.700A2 2 0 0 1 22 16.920z" />
  ),
  message: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  receipt: (
    <>
      <path d="M5 3v18l2.500-1.500L10 21l2-1.500 2 1.500 2.500-1.500L19 21V3z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.500 8a2.500 2.500 0 0 1 0-5C11 3 12 8 12 8s1-5 4.500-5a2.500 2.500 0 0 1 0 5" />
    </>
  ),
  shell: (
    <>
      <path d="M12 20.500C6.500 19 3 15 3 10.500 3 6.500 7 4 12 4s9 2.500 9 6.500c0 4.500-3.500 8.500-9 10z" />
      <path d="M12 20.500V4M12 20.500 6 6M12 20.500 18 6" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12c0-4-3-6-8-6 0 4 3 6 8 6zM12 15c0-3 2.500-5 8-5 0 3-3 5-8 5z" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.500 8.500-2 5-5 2 2-5z" />
    </>
  ),
  surf: (
    <>
      <path d="M5 19c-1-4 2-10 6.500-13.500C14 3.500 18 3 20 4c1 2 .500 6-1.500 8.500C15 17 9 20 5 19z" />
      <path d="M5 19 19.500 4.500" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M6.300 17.700l-1.400 1.400M19.100 4.900l-1.400 1.400" />
    </>
  ),
  book: (
    <>
      <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" />
      <path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
    </>
  ),
  board: (
    <>
      <path d="M3 9c1 2 2.500 3 5 3h8c2.500 0 4-1 5-3" />
      <circle cx="8" cy="16" r="2" />
      <circle cx="16" cy="16" r="2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M8 2v4M16 2v4M3 10h18" />
    </>
  ),
  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M9 13h6M9 17h6" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.500.500l3-3a5 5 0 0 0-7-7l-1.700 1.700" />
      <path d="M14 11a5 5 0 0 0-7.500-.500l-3 3a5 5 0 0 0 7 7l1.700-1.700" />
    </>
  ),
  ledger: (
    <>
      <path d="M4 19.500V5a2 2 0 0 1 2-2h14v18H6.500A2.500 2.500 0 0 1 4 18.500" />
      <path d="M4 18.500A2.500 2.500 0 0 1 6.500 16H20M9 7h7M9 11h5" />
    </>
  ),
  pencil: (
    <>
      <path d="M12 20h9" />
      <path d="M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z" />
    </>
  ),
  archive: (
    <>
      <rect x="2" y="3" width="20" height="5" rx="1" />
      <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4" />
    </>
  ),
  megaphone: (
    <>
      <path d="m3 11 18-5v12L3 14z" />
      <path d="M11.600 16.800a3 3 0 1 1-5.800-1.600" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

type Props = {
  name: IconName;
  /** 크기·색 — 기본은 20px, 글자색을 따른다 */
  className?: string;
  /** 뜻을 전해야 할 때만. 없으면 꾸밈으로 보고 읽지 않는다. */
  label?: string;
};

export default function Icon({ name, className = "h-5 w-5", label }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}

/** 카드 머리에 놓는 아이콘 — 옅은 바탕의 둥근 네모 안에 선 아이콘 하나. */
export function IconBadge({ name, className = "bg-sea-50 text-sea-600" }: { name: IconName; className?: string }) {
  return (
    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${className}`}>
      <Icon name={name} className="h-6 w-6" />
    </span>
  );
}

/** 글 앞에 아이콘을 붙인 한 줄(목록 줄·제목). 글이 길어 줄이 바뀌어도 아이콘은 첫 줄에 맞는다. */
export function IconLine({ name, children, className = "" }: { name: IconName; children: ReactNode; className?: string }) {
  return (
    <span className={`flex items-start gap-2 ${className}`}>
      <Icon name={name} className="mt-[0.2em] h-[1.1em] w-[1.1em] text-sea-500" />
      <span>{children}</span>
    </span>
  );
}
