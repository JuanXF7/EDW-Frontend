import type { MenuOption } from "../api/menu";

type Props = {
  current: string;
  onChange: (page: string) => void;
  menuOptions: MenuOption[];
  username: string;
  role: "USER" | "ADMIN";
  onLogout: () => void;
};

export default function SidebarMenu({
  current,
  onChange,
  menuOptions,
  username,
  role,
  onLogout,
}: Props) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-bold text-black" style={{color:"black"}}>MiniPOS</h2>
      </div>

      {/* Nav options */}
      <nav className="flex flex-col gap-1 flex-1">
        {menuOptions.map((mo) => (
          <button
            key={mo.id}
            className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              current === mo.path
                ? "bg-black text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
            onClick={() => onChange(mo.path)}
          >
            {mo.name}
          </button>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="mt-auto pt-4 border-t border-gray-200">
        <div className="mb-2 px-1">
          <p className="text-xs font-semibold text-gray-800 truncate">{username}</p>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              role === "ADMIN"
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            {role}
          </span>
        </div>
        <button
          onClick={onLogout}
          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
