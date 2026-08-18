/**
 * Graphic Design 分類資料夾
 *
 * 用法：把圖丟進對應資料夾即可自動出現在畫廊
 *   src/assets/images/graphic/channel-promo/
 *   src/assets/images/graphic/social-ads/
 *   src/assets/images/graphic/ecommerce/
 *   src/assets/images/graphic/greeting-cards/
 *   src/assets/images/graphic/press-release/
 *
 * 請放 webp。檔名建議用英文與連字號。
 * 同一資料夾內依檔名排序；封面用該資料夾第一張。
 */

export type GraphicFolderId =
  | "channel-promo"
  | "social-ads"
  | "ecommerce"
  | "greeting-cards"
  | "press-release";

export interface GraphicFolder {
  id: GraphicFolderId;
  /** i18n key：分類名稱 */
  titleKey: string;
  /** 該分類下的所有圖片 URL（已由 Vite 處理） */
  images: string[];
  /** 封面（第一張；若無圖則為空字串） */
  cover: string;
  /** 張數 */
  count: number;
}

const FOLDER_META: {
  id: GraphicFolderId;
  titleKey: string;
}[] = [
  {
    id: "channel-promo",
    titleKey: "works.graphic.folders.channelPromo",
  },
  {
    id: "social-ads",
    titleKey: "works.graphic.folders.socialAds",
  },
  {
    id: "ecommerce",
    titleKey: "works.graphic.folders.ecommerce",
  },
  {
    id: "greeting-cards",
    titleKey: "works.graphic.folders.greetingCards",
  },
  {
    id: "press-release",
    titleKey: "works.graphic.folders.pressRelease",
  },
];

const imageModules = import.meta.glob<string>(
  "../assets/images/graphic/*/*.webp",
  { eager: true, import: "default" }
);

function imagesFor(folderId: GraphicFolderId): string[] {
  const needle = `/graphic/${folderId}/`;
  return Object.entries(imageModules)
    .filter(([path]) => path.includes(needle))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, url]) => url);
}

export const graphicFolders: GraphicFolder[] = FOLDER_META.map((meta) => {
  const images = imagesFor(meta.id);
  return {
    ...meta,
    images,
    cover: images[0] ?? "",
    count: images.length,
  };
});

export function getGraphicFolder(
  id: string
): GraphicFolder | undefined {
  return graphicFolders.find((f) => f.id === id);
}
