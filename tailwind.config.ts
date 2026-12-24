import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sea: {
          50: "#f0f7f8",
          100: "#d9ecef",
          200: "#b3d9e0",
          300: "#7fbcc7",
          400: "#4d9daa",
          500: "#2f8290",
          600: "#256877",
          700: "#1f5361",
          800: "#1c434f",
          900: "#193944",
        },
        earth: {
          50: "#faf7f2",
          100: "#f3ebdd",
          200: "#e6d3b5",
          300: "#d4b585",
          400: "#c19558",
          500: "#a97a41",
          600: "#8f6236",
          700: "#734d2e",
          800: "#5f3f2a",
          900: "#503526",
        },
      },
      fontFamily: {
        sans: ['"Pretendard"', '"Noto Sans KR"', 'system-ui', 'sans-serif'],
      },
      // 2026-12-24 사교원 공용 토큰(sk-tokens.css)에 잇는다. 값이 같은 것만 — 토큰이 없으면(로컬) 대체값으로 보인다.
      //   --sk-tap 44px        → min-h-tap / min-w-tap (누르는 곳 최소 크기)
      //   --sk-radius-sm 8px   → rounded-lg (기존 0.5rem 과 같음)
      //   --sk-radius 12px     → rounded-xl (기존 0.75rem 과 같음)
      // 색(sea·earth)은 망남조합 자체 색이라 잇지 않는다. rounded-2xl(16px)은 --sk-radius-lg(20px)와 달라 그대로 둔다.
      minHeight: { tap: "var(--sk-tap, 44px)" },
      minWidth: { tap: "var(--sk-tap, 44px)" },
      borderRadius: {
        lg: "var(--sk-radius-sm, 0.5rem)",
        xl: "var(--sk-radius, 0.75rem)",
      },
      // 가장 작은 글씨(text-xs): 휴대폰·태블릿에서는 14px, 넓은 화면에서는 기존 12px (globals.css 의 --fs-xs)
      fontSize: {
        xs: ["var(--fs-xs, 0.75rem)", { lineHeight: "var(--lh-xs, 1rem)" }],
      },
    },
  },
  plugins: [],
};

export default config;
