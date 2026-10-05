import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  LayoutDashboard,
  Users,
  UserCog,
  ShieldCheck,
  Settings, 
  Building2,
  Home,
  ClipboardList,
  KeyRound,
  ChevronDown,
  ChevronRight,
  UserPlus,
  UserRoundCog,
  LockKeyhole,
} from "lucide-react";

const Menu = () => {
  const admin = useSelector((state) => state.admin);

  const permissions = admin?.permissions || {};

  const hasPermission = (module, permission) => {
    return permissions?.[module]?.[permission] === true;
  };

  const menuItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
      show: true,
    },

    // -------------------------
    // RENTAL PLATFORM
    // -------------------------

    {
      label: "Properties",
      icon: Building2,
      show: true,
      children: [
        {
          label: "All Properties",
          path: "/dashboard/properties",
          icon: Home,
          show: true,
        },
        {
          label: "Add Property",
          path: "/dashboard/properties/create",
          icon: ClipboardList,
          show: true,
        },
      ],
    },

    
    {
      label: "Permissions",
      path: "/dashboard/permissions",
      icon: ClipboardList,
      show: true,
    },

    {
      label: "Bookings",
      path: "/dashboard/bookings",
      icon: ClipboardList,
      show: true,
    },

    {
      label: "Tenants",
      path: "/dashboard/tenants",
      icon: Users,
      show: true,
    },

    // -------------------------
    // ADMIN MANAGEMENT
    // -------------------------

    {
      label: "Admins",
      icon: UserCog,
      show: hasPermission("admin", "read"),
      children: [
        {
          label: "All Admins",
          path: "/dashboard/admins",
          icon: Users,
          show: hasPermission("admin", "read"),
        },

        {
          label: "Create Admin",
          path: "/dashboard/admins/create",
          icon: UserPlus,
          show: hasPermission("admin", "creation"),
        },

        {
          label: "Admin Permissions",
          path: "/dashboard/admins/permissions",
          icon: LockKeyhole,
          show: hasPermission("admin", "changePermission"),
        },
      ],
    },

    // -------------------------
    // MANAGER MANAGEMENT
    // -------------------------

    {
      label: "Managers",
      icon: UserRoundCog,
      show:
        hasPermission("manager", "creation") ||
        hasPermission("manager", "changePermission"),
      children: [
        {
          label: "All Managers",
          path: "/dashboard/managers",
          icon: Users,
          show: true,
        },

        {
          label: "Create Manager",
          path: "/dashboard/managers/create",
          icon: UserPlus,
          show: hasPermission("manager", "creation"),
        },

        {
          label: "Manager Permissions",
          path: "/dashboard/managers/permissions",
          icon: LockKeyhole,
          show: hasPermission("manager", "changePermission"),
        },
      ],
    },

    // -------------------------
    // SETTINGS
    // -------------------------

    {
      label: "Settings",
      path: "/dashboard/settings",
      icon: Settings,
      show: true,
    },
  ];

  return (
    <div className="h-full sticky top-0 hide-scrollbar overflow-y-auto w-64 bg-white">

      {/* Menu Header */}
      <div className="px-5 py-5 border-b border-gray-100">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
          Main Menu
        </p>
      </div>

      {/* Menu */}
      <nav className="p-3 space-y-1">

        {menuItems
          .filter((item) => item.show)
          .map((item) => (
            <MenuItem
              key={item.label}
              item={item}
            />
          ))}

      </nav>

      {/* Permission Info */}
      <div className="px-4 mt-5 mb-5">
        <div className="rounded-xl border border-purple-100 bg-purple-50 p-3">

          <div className="flex items-center gap-2">
            <ShieldCheck
              size={17}
              className="text-accent"
            />

            <span className="text-xs font-semibold text-primary">
              Access Level
            </span>
          </div>

          <p className="text-xs text-muted mt-2">
            {admin?.accountType
              ?.replace("_", " ")
              ?.toUpperCase()}
          </p>

        </div>
      </div>

    </div>
  );
};

const MenuItem = ({ item }) => {
  const [open, setOpen] = React.useState(false);

  const Icon = item.icon;

  // Item without children
  if (!item.children) {
    return (
      <NavLink
        to={item.path}
        end
        className={({ isActive }) =>
          `
          group flex items-center gap-3 px-3 py-2.5 rounded-lg
          text-sm font-medium transition-all duration-200
          ${
            isActive
              ? "bg-accent text-white shadow-sm"
              : "text-primary hover:bg-gray-100"
          }
          `
        }
      >
        <Icon size={18} />

        <span>
          {item.label}
        </span>
      </NavLink>
    );
  }

  const visibleChildren = item.children.filter(
    (child) => child.show
  );

  // Don't render parent if no children are accessible
  if (visibleChildren.length === 0) {
    return null;
  }

  return (
    <div>

      {/* Parent */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          w-full
          flex
          items-center
          justify-between
          gap-3
          px-3
          py-2.5
          rounded-lg
          text-sm
          font-medium
          text-primary
          hover:bg-gray-100
          transition-all
        "
      >
        <div className="flex items-center gap-3">
          <Icon size={18} />

          <span>
            {item.label}
          </span>
        </div>

        {open ? (
          <ChevronDown size={16} className="text-muted" />
        ) : (
          <ChevronRight size={16} className="text-muted" />
        )}
      </button>

      {/* Children */}
      {open && (
        <div className="mt-1 ml-4 pl-3 border-l border-gray-200 space-y-1">

          {visibleChildren.map((child) => {
            const ChildIcon = child.icon;

            return (
              <NavLink
                key={child.label}
                to={child.path}
                className={({ isActive }) =>
                  `
                  flex
                  items-center
                  gap-3
                  px-3
                  py-2
                  rounded-lg
                  text-sm
                  transition-all
                  ${
                    isActive
                      ? "bg-purple-50 text-accent font-semibold"
                      : "text-muted hover:text-primary hover:bg-gray-50"
                  }
                  `
                }
              >
                <ChildIcon size={16} />

                <span>
                  {child.label}
                </span>
              </NavLink>
            ); 
          })}

        </div>
      )}
    </div>
  );
};

export default Menu;