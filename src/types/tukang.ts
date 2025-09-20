import { Category } from "@prisma/client";

export type CreateTukang = {
  name: string;
  category: Category;  // MATIC | MANUAL | KOPLING
  price: number;
  status?: boolean; // default true
};

export type UpdateTukang = {
  id: string;
  name?: string;
  category?: Category;
  price?: number;
  status?: boolean;
};

// Single filter
export type GetTukang = {
  name?: string;
  category?: Category;
  status?: boolean;
};

// Multiple tukangs (list/filter)
export type GetTukangs = {
  category?: Category;
  status?: boolean;
};
