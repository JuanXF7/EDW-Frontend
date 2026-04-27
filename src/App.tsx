import './App.css'
import { useState } from 'react'
import CustomersPage from "./pages/CustomersPage";
import DepartamentPage from './pages/DepartamentPage';
import TestMenuOptionPage from './pages/TestMenuOptionPage';
import AboutPage from './pages/AboutPage';
import HomePage from './pages/HomePage';
import ActivitiesPage from './pages/ActivitiesPage';
import MainLayout from "./layouts/MainLayout";
import SidebarMenu from "./components/SidebarMenu";
import LoginPage from './pages/LoginPage';
import { useMenu } from "./api/menu.queries";
import { useAuthContext } from './context/AuthContext';

function AppContent() {
    const { user, logout } = useAuthContext();
    const isAdmin = user?.role === "ADMIN";

    const [page, setPage] = useState(isAdmin ? "customers" : "home");

    // roleId null = sin sesión (no ejecuta), 0 = USER, 1 = ADMIN
    const { data: menuOptions = [], isLoading } = useMenu(user?.roleId ?? null);

    function renderContent() {
        switch (page) {
            case "customers":   return <CustomersPage />;
            case "departments": return <DepartamentPage />;
            case "tmo":         return <TestMenuOptionPage />;
            case "about":       return <AboutPage />;
            case "home":        return <HomePage />;
            case "activities":  return <ActivitiesPage />;
            default:            return isAdmin ? <CustomersPage /> : <HomePage />;
        }
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-gray-500">
                Cargando menú...
            </div>
        );
    }

    return (
        <MainLayout
            sidebar={
                <SidebarMenu
                    current={page}
                    onChange={setPage}
                    menuOptions={menuOptions}
                    username={user?.username ?? ""}
                    role={user?.role ?? "USER"}
                    onLogout={logout}
                />
            }
            content={renderContent()}
        />
    );
}

function App() {
    const { user } = useAuthContext();
    if (!user) return <LoginPage />;
    return <AppContent />;
}

export default App;
