import { Navigate, Outlet } from "react-router-dom";
import Header from "../../components/layouts/Header";
import Sidebar from "../../components/layouts/Sidebar";

const Layout = ({ user, onLogout }) => {
    if (!user) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <Header user={user} onLogout={onLogout} />

            <div className="flex flex-1">
                <Sidebar />

                <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
