export interface ChecklistItem {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  items: ChecklistItem[];
}

export interface Game {
  id: string;
  name: string;
  coverImage: string;
  categories: Category[];
}