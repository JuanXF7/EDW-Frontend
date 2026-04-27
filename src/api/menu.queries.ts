import { useQuery } from "@tanstack/react-query";
import { menuApi, type MenuOption } from "./menu";

const keys = {
    menu: (roleId: number | null) => ["menu", roleId] as const,
};

export function useMenu(roleId: number | null) {
    return useQuery({
        queryKey: keys.menu(roleId),
        queryFn: () => menuApi.getByRole(roleId!),
        // roleId === 0 es USER válido — solo bloqueamos cuando no hay sesión (null)
        enabled: roleId !== null,
    });
}

export type { MenuOption };
