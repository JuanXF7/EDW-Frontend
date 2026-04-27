import { http } from "./http";

export interface MenuOption {
    id: number;
    name: string;
    path: string;
    icon: string;
    displayOrder: number;
    role: string;
}

export const menuApi = {
    getByRole: (roleId: number) =>
        http<MenuOption[]>(`/api/menu/${roleId}`),
};