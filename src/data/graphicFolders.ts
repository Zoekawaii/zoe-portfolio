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
 * 列表／資料夾卡片用 720px 縮圖；點開 Lightbox 才載原圖。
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
  /** 張數（不需載入圖片檔就能算） */
  count: number;
}

type ImageLoader = () => Promise<string>;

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

const thumbLoaders = import.meta.glob<string>(
  "../assets/images/graphic/*/*.webp",
  {
    query: { w: "720", quality: "70", format: "webp" },
    import: "default",
  }
);

const fullLoaders = import.meta.glob<string>(
  "../assets/images/graphic/*/*.webp",
  { import: "default" }
);

function loadersFor(
  folderId: GraphicFolderId,
  modules: Record<string, ImageLoader>
): ImageLoader[] {
  const needle = `/graphic/${folderId}/`;
  return Object.entries(modules)
    .filter(([path]) => path.includes(needle))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, loader]) => loader);
}

export const graphicFolders: GraphicFolder[] = FOLDER_META.map((meta) => ({
  ...meta,
  count: loadersFor(meta.id, thumbLoaders).length,
}));

export function getGraphicFolder(
  id: string
): GraphicFolder | undefined {
  return graphicFolders.find((f) => f.id === id);
}

export async function loadFolderPeeks(
  folderId: GraphicFolderId,
  n = 3
): Promise<string[]> {
  const loaders = loadersFor(folderId, thumbLoaders).slice(0, n);
  return Promise.all(loaders.map((load) => load()));
}

export async function loadFolderThumbs(
  folderId: GraphicFolderId
): Promise<string[]> {
  return Promise.all(
    loadersFor(folderId, thumbLoaders).map((load) => load())
  );
}

export async function loadFolderImageFull(
  folderId: GraphicFolderId,
  index: number
): Promise<string | undefined> {
  const loader = loadersFor(folderId, fullLoaders)[index];
  return loader?.();
}
