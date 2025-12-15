import { LogOut } from "lucide-react";

const Header = ({ user, onLogout }) => {
    
    return (
        <header className="bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <h1 className="text-xl font-bold text-primary">
                    Legal Consultation
                </h1>

                <div className="flex items-center">
                    <span className="mr-4 text-gray-600">
                        Welcome, {user?.fullName}
                    </span>

                    <button
                        onClick={onLogout}
                        className="flex items-center text-gray-600 hover:text-accent"
                    >
                        <LogOut className="h-5 w-5 mr-1" />
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
