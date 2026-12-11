import gameUntamed25Img from "@/assets/images/Game untamed25_KV.webp?w=720&quality=70";
import computex25Img from "@/assets/images/computex25_KV.webp?w=720&quality=70";
import brandmonth25Img from "@/assets/images/brandmonth25_KV.webp?w=720&quality=70";
import teamgroupecoforce24Img from "@/assets/images/teamgroupecoforce24_KV.webp?w=720&quality=70";
import unlockthenexttierImg from "@/assets/images/unlockthenexttier_KV.webp?w=720&quality=70";
import brandmonth26Img from "@/assets/images/brandmonth26_KV.webp?w=720&quality=70";
import upgradeSeason26Img from "@/assets/images/UpgradeSeason26_KV.webp?w=720&quality=70";
import reviewOf2026Img from "@/assets/images/ReviewOf2026_KV.webp?w=720&quality=70";

/**
 * 彈窗用的完整網頁長截圖。
 * 把圖放到：src/assets/images/web-screenshots/
 * 檔名對應 screenshot，請放 webp。
 * 還沒放圖時，彈窗會先用 Grid 的 KV 圖。
 */
const webScreenshotLoaders = import.meta.glob<string>(
  "../assets/images/web-screenshots/*.webp",
  { import: "default" }
);

export async function loadWebScreenshot(
  filename: string
): Promise<string | undefined> {
  const match = Object.entries(webScreenshotLoaders).find(([path]) => {
    const base = path.split("/").pop() ?? "";
    return base.startsWith(`${filename}.`);
  });
  return match?.[1]();
}

export type WorkCategory = "web" | "graphic";

export type WorkRoleTag = "visual" | "frontend" | "interaction";

export interface WorkItem {
  id: string;
  category: WorkCategory;
  image: string;
  titleKey: string;
  subtitleKey: string;
  descKey: string;
  roleKey: string;
  highlightKey: string;
  roleTags: WorkRoleTag[];
  tools: string[];
  year: string;
  featured: boolean;
  screenshot?: string;
  link?: string;
}

type WebWorkInput = {
  id: string;
  /** 對應 locales 裡 works.webDesign.slides.{i18nKey} */
  i18nKey: string;
  image: string;
  /** 依原本的 role 文案對應，沒有互動設計的作品不要加 interaction */
  roleTags: WorkRoleTag[];
  tools: string[];
  year: string;
  featured?: boolean;
  screenshot?: string;
  link?: string;
};

function webWork(input: WebWorkInput): WorkItem {
  const base = `works.webDesign.slides.${input.i18nKey}`;
  return {
    id: input.id,
    category: "web",
    image: input.image,
    titleKey: `${base}.title`,
    subtitleKey: `${base}.subtitle`,
    descKey: `${base}.desc`,
    roleKey: `${base}.role`,
    highlightKey: `${base}.highlight`,
    roleTags: input.roleTags,
    tools: input.tools,
    year: input.year,
    featured: input.featured ?? true,
    screenshot: input.screenshot,
    link: input.link,
  };
}

/**
 * 作品排序規則（做法 A）：
 * - 同一分類內，越上面的項目越新
 * - 新增作品時，插到該分類區塊的最上面即可
 */
export const works: WorkItem[] = [
  webWork({
    id: "web-review-of-2026",
    i18nKey: "reviewOf2026",
    image: reviewOf2026Img,
    roleTags: ["visual", "frontend", "interaction"],
    tools: ["Vue 3", "SSG", "Tailwind CSS", "Google Apps Script", "Cloudflare Turnstile"],
    year: "2026",
    screenshot: "reviewof2026",
    link: "https://event.teamgroupinc.com/reviewof2026/tw/",
  }),
  webWork({
    id: "web-upgrade-season-2026",
    i18nKey: "upgradeSeason2026",
    image: upgradeSeason26Img,
    roleTags: ["visual", "frontend", "interaction"],
    tools: ["Vue 3", "SSG", "Tailwind CSS", "Google Apps Script", "Cloudflare Turnstile"],
    year: "2026",
    screenshot: "UpgradeSeason26",
    link: "https://event.teamgroupinc.com/vi/upgradeseason2026/",
  }),
  webWork({
    id: "web-unlockthenexttier",
    i18nKey: "unlockthenexttier",
    image: unlockthenexttierImg,
    roleTags: ["visual", "frontend", "interaction"],
    tools: ["Vue 3", "SSG", "Tailwind CSS", "Google Apps Script", "Cloudflare Turnstile"],
    year: "2026",
    screenshot: "unlockthenexttier",
    link: "https://event.teamgroupinc.com/au/unlockthenexttier2026/",
  }),
  webWork({
    id: "web-brandmonth26",
    i18nKey: "brandmonth26",
    image: brandmonth26Img,
    roleTags: ["visual", "frontend"],
    tools: ["Vue 3", "Tailwind CSS", "SSG"],
    year: "2026",
    screenshot: "brandmonth26",
    link: "https://event.teamgroupinc.com/tw/brandmonth26/",
  }),
  webWork({
    id: "web-computex",
    i18nKey: "computex",
    image: computex25Img,
    roleTags: ["visual", "frontend", "interaction"],
    tools: ["HTML", "MasterCSS", "JavaScript"],
    year: "2025",
    screenshot: "computex",
    link: "https://event.teamgroupinc.com/en/computex2025/",
  }),
  webWork({
    id: "web-brand-month",
    i18nKey: "brandMonth",
    image: brandmonth25Img,
    roleTags: ["visual", "frontend", "interaction"],
    tools: ["HTML", "Bootstrap", "GSAP", "JavaScript"],
    year: "2025",
    link: "https://event.teamgroupinc.com/tw/brandmonth25/",
  }),
  webWork({
    id: "web-australia",
    i18nKey: "australia",
    image: gameUntamed25Img,
    roleTags: ["visual", "frontend", "interaction"],
    tools: ["Vue 3", "Tailwind CSS", "Google Apps Script"],
    year: "2025",
    screenshot: "australia2025",
    link: "https://event.teamgroupinc.com/au/gameuntamed2025/",
  }),
  webWork({
    id: "web-eco-force",
    i18nKey: "ecoForce",
    image: teamgroupecoforce24Img,
    roleTags: ["visual", "frontend"],
    tools: ["HTML", "Bootstrap", "JavaScript"],
    year: "2024",
    featured: false,
    screenshot: "eco-force",
    link: "https://event.teamgroupinc.com/en/teamgroupecoforce2024/",
  }),
];

export const featuredWorks = works.filter((w) => w.featured);

export function worksByCategory(category: WorkCategory): WorkItem[] {
  return works.filter((w) => w.category === category);
}
