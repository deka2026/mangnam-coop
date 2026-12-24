// 빈 상태 한 가지 꼴(2026-12-24): 아이콘 + 한 줄 설명 + 다음 행동.
// 값이 아직 없는 자리(자료 없음·준비 중)에 쓴다. 없는 값을 지어내지 않고, 지금 할 수 있는 일을 알려 준다.
import Link from "next/link";
import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

export type EmptyAction = { href: string; label: string; primary?: boolean; external?: boolean };

export default function EmptyState({
  icon,
  title,
  children,
  actions = [],
  className = "",
}: {
  icon: IconName;
  title: string;
  children?: ReactNode;
  actions?: EmptyAction[];
  className?: string;
}) {
  return (
    <div className={`card flex flex-col items-center px-6 py-10 text-center ${className}`}>
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sea-50 text-sea-500">
        <Icon name={icon} className="h-7 w-7" />
      </span>
      <p className="mt-4 text-lg font-bold text-sea-800">{title}</p>
      {children && <p className="mt-2 max-w-md leading-relaxed text-sea-700">{children}</p>}
      {actions.length > 0 && (
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          {actions.map((a) =>
            a.external ? (
              <a key={a.href} href={a.href} target="_blank" rel="noopener" className={a.primary ? "btn-primary" : "btn-outline"}>
                {a.label}
              </a>
            ) : (
              <Link key={a.href} href={a.href} className={a.primary ? "btn-primary" : "btn-outline"}>
                {a.label}
              </Link>
            )
          )}
        </div>
      )}
    </div>
  );
}
