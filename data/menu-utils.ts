import { MENU_CATEGORIES, type MenuItem } from "./menu";

export function getAllMenuItems(): (MenuItem & { categoryId: string; categoryLabel: string })[] {
  return MENU_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({
      ...item,
      categoryId: cat.id,
      categoryLabel: cat.label,
    }))
  );
}

export function getMenuItemById(id: string) {
  return getAllMenuItems().find((i) => i.id === id);
}
