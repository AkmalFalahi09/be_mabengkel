import { Category } from "@prisma/client";
export type CreateTukangDTO = {
    name: string;
    phone: string;
    category: Category;
};
export type UpdateTukangDTO = {
    id: string;
    name?: string;
    phone?: string;
    category?: Category;
    status?: boolean;
};
export type GetTukangDTO = {
    id: string;
};
export type GetTukangsDTO = {
    category?: Category;
    status?: boolean;
};
//# sourceMappingURL=tukang.d.ts.map