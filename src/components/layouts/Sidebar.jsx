import { NavLink } from "react-router-dom";
import { LayoutDashboard, Briefcase } from "lucide-react";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center px-4 py-2 rounded-lg transition
     ${
       isActive
         ? "bg-primary text-white"
         : "text-gray-700 hover:bg-primary hover:text-white"
     }`;

  return (
    <aside className="w-64 bg-white shadow-md hidden md:block">
      <nav className="p-4 space-y-2">
        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard className="h-5 w-5 mr-3" />
          Dashboard
        </NavLink>

        <NavLink to="/case" className={linkClass}>
          <Briefcase className="h-5 w-5 mr-3" />
          Case
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
