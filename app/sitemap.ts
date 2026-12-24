import type { MetadataRoute } from "next";

// 정적 내보내기(out/sitemap.xml → sakyowon.co.kr/mangnam-coop/sitemap.xml).
// 관리자 화면과, 단추를 숨겨 둔 후원·펀딩 쪽(2026-12-24, 이사장 결정 대기)은 넣지 않는다.
export const dynamic = "force-static";

const SITE_URL = "https://sakyowon.co.kr/mangnam-coop";

const paths = [
  "/",
  "/business/village-store/",
  "/business/stay/",
  "/mulmeong/",
  "/village-school/",
  "/village-school/teen/",
  "/village-school/youth/",
  "/village-school/senior/",
  "/plogging/",
  "/disclosure/",
  "/performance/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
