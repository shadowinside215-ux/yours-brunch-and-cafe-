import {
  BusinessSettings,
  WebsiteSettings,
  MenuCategory,
  MenuItem,
  GalleryImage,
} from '../types';
import {
  INITIAL_BUSINESS_SETTINGS,
  INITIAL_WEBSITE_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_MENU_ITEMS,
  INITIAL_GALLERY_IMAGES,
} from '../data/initialData';

// Local Storage Keys for Browser Persistence
const STORAGE_KEYS = {
  BUSINESS: 'yours_brunch_business_settings_v7',
  WEBSITE: 'yours_brunch_website_settings_v7',
  CATEGORIES: 'yours_brunch_categories_v7',
  ITEMS: 'yours_brunch_menu_items_v7',
  GALLERY: 'yours_brunch_gallery_v7',
};

export function getBusinessSettingsSync(): BusinessSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.BUSINESS);
    if (stored) {
      const parsed = JSON.parse(stored) as BusinessSettings;
      if (!parsed.logoUrl) {
        parsed.logoUrl = INITIAL_BUSINESS_SETTINGS.logoUrl;
      }
      return parsed;
    }
  } catch {
    // fallback to defaults
  }
  return INITIAL_BUSINESS_SETTINGS;
}

export async function fetchBusinessSettings(): Promise<BusinessSettings> {
  return getBusinessSettingsSync();
}

export async function saveBusinessSettings(settings: BusinessSettings): Promise<void> {
  localStorage.setItem(
    STORAGE_KEYS.BUSINESS,
    JSON.stringify({
      ...settings,
      updatedAt: new Date().toISOString(),
    })
  );
}

export function getWebsiteSettingsSync(): WebsiteSettings {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.WEBSITE);
    if (stored) {
      return JSON.parse(stored) as WebsiteSettings;
    }
  } catch {
    // fallback to defaults
  }
  return INITIAL_WEBSITE_SETTINGS;
}

export async function fetchWebsiteSettings(): Promise<WebsiteSettings> {
  return getWebsiteSettingsSync();
}

export async function saveWebsiteSettings(settings: WebsiteSettings): Promise<void> {
  localStorage.setItem(
    STORAGE_KEYS.WEBSITE,
    JSON.stringify({
      ...settings,
      updatedAt: new Date().toISOString(),
    })
  );
}

export function getCategoriesSync(): MenuCategory[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
    if (stored) {
      return JSON.parse(stored) as MenuCategory[];
    }
  } catch {
    // fallback to defaults
  }
  return INITIAL_CATEGORIES;
}

export async function fetchCategories(): Promise<MenuCategory[]> {
  return getCategoriesSync();
}

export async function saveCategories(categories: MenuCategory[]): Promise<void> {
  localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
}

export function getMenuItemsSync(): MenuItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.ITEMS);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as MenuItem[];
      }
    }
  } catch {
    // fallback to defaults
  }
  return INITIAL_MENU_ITEMS;
}

export async function fetchMenuItems(): Promise<MenuItem[]> {
  return getMenuItemsSync();
}

export async function saveMenuItem(item: MenuItem): Promise<void> {
  const current = await fetchMenuItems();
  const index = current.findIndex((i) => i.id === item.id);
  const updated =
    index >= 0
      ? [...current.slice(0, index), item, ...current.slice(index + 1)]
      : [...current, item];
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(updated));
}

export async function deleteMenuItem(itemId: string): Promise<void> {
  const current = await fetchMenuItems();
  const updated = current.filter((i) => i.id !== itemId);
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(updated));
}

export function getGalleryImagesSync(): GalleryImage[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.GALLERY);
    if (stored) {
      return JSON.parse(stored) as GalleryImage[];
    }
  } catch {
    // fallback to defaults
  }
  return INITIAL_GALLERY_IMAGES;
}

export async function fetchGalleryImages(): Promise<GalleryImage[]> {
  return getGalleryImagesSync();
}

export async function saveGalleryImage(img: GalleryImage): Promise<void> {
  const current = await fetchGalleryImages();
  const index = current.findIndex((i) => i.id === img.id);
  const updated =
    index >= 0
      ? [...current.slice(0, index), img, ...current.slice(index + 1)]
      : [...current, img];
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(updated));
}

export async function deleteGalleryImage(imageId: string): Promise<void> {
  const current = await fetchGalleryImages();
  const updated = current.filter((i) => i.id !== imageId);
  localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(updated));
}
